
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Send, Search, Brain, Globe, Loader2, Trash2, X, RotateCcw } from 'lucide-react';
import { Message, ChatMode, ChatSession } from '../types';
import { getTextProviderStatus, getTextQuotaStatus, sendMessageToGemini } from '../services/geminiService';
import { MessageBubble } from './MessageBubble';
import { useLanguage } from '../contexts/LanguageContext';
import { useUser } from '../contexts/UserContext';

export const ChatInterface: React.FC = () => {
  const { t, language, dir } = useLanguage();
  const { activeSessionId, setActiveSessionId } = useUser();
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSearchVisible, setIsSearchVisible] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mode, setMode] = useState<ChatMode>('fast');
  const [textProviderReady, setTextProviderReady] = useState(false);
  const [textProvider, setTextProvider] = useState<'workers_ai' | 'agentrouter' | null>(null);
  const [quotaStatus, setQuotaStatus] = useState<{ remaining: number; resetAt: string } | null>(null);
  const [isClearConfirming, setIsClearConfirming] = useState(false);
  const [contextNotice, setContextNotice] = useState(false);
  const [cancelNotice, setCancelNotice] = useState(false);
  
  const [messages, setMessages] = useState<Message[]>([]);

  const messagesContainerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const lastSentModeRef = useRef<ChatMode | null>(null);
  const modeContextStartRef = useRef(0);
  const sendingRef = useRef(false);
  // کنترل لغو درخواست جاری و جلوگیری از ورود پاسخ دیررس به گفت‌وگوی تازه
  const abortControllerRef = useRef<AbortController | null>(null);
  const activeSessionRef = useRef(activeSessionId);
  activeSessionRef.current = activeSessionId;

  const refreshQuota = useCallback(async () => {
    const status = await getTextQuotaStatus();
    setQuotaStatus(status ? { remaining: status.remaining, resetAt: status.resetAt } : null);
    return status;
  }, []);

  const starterPrompts = language === 'fa'
    ? ['برای شروع یک سایت معرفی خدمات چه اطلاعاتی لازم است؟', 'سه ایده برای بهترشدن صفحهٔ محصولات پیشنهاد بده.', 'از توضیحات من یک خلاصهٔ کوتاه پروژه بساز.']
    : ['What information is needed to start a service website?', 'Suggest three ways to improve a product page.', 'Turn my notes into a short project brief.'];

  useEffect(() => {
    let active = true;
    const refresh = () => {
      void getTextProviderStatus().then((status) => {
        if (!active) return;
        setTextProviderReady(status.ready);
        setTextProvider(status.provider);
      });
    };
    refresh();
    window.addEventListener('online', refresh);
    window.addEventListener('offline', refresh);
    return () => { active = false; window.removeEventListener('online', refresh); window.removeEventListener('offline', refresh); };
  }, []);

  useEffect(() => {
    if (!textProviderReady) {
      setQuotaStatus(null);
      return;
    }
    let active = true;
    const refresh = async () => {
      const status = await getTextQuotaStatus();
      if (active) setQuotaStatus(status ? { remaining: status.remaining, resetAt: status.resetAt } : null);
    };
    const refreshWhenVisible = () => {
      if (document.visibilityState === 'visible') void refresh();
    };
    void refresh();
    window.addEventListener('online', refreshWhenVisible);
    document.addEventListener('visibilitychange', refreshWhenVisible);
    return () => {
      active = false;
      window.removeEventListener('online', refreshWhenVisible);
      document.removeEventListener('visibilitychange', refreshWhenVisible);
    };
  }, [textProviderReady]);

  useEffect(() => {
    if (!textProviderReady || !quotaStatus?.resetAt) return;
    let active = true;
    let timer: number | undefined;
    const schedule = (resetAtValue: string, retryDelay?: number) => {
      const resetAt = Date.parse(resetAtValue);
      if (!Number.isFinite(resetAt)) return;
      const delay = retryDelay ?? Math.min(Math.max(resetAt - Date.now() + 1000, 1000), 2_147_000_000);
      timer = window.setTimeout(async () => {
        const status = await refreshQuota();
        if (!active) return;
        if (status?.resetAt && status.resetAt !== resetAtValue) schedule(status.resetAt);
        else schedule(resetAtValue, Math.min((retryDelay ?? 500) * 2, 60_000));
      }, delay);
    };
    schedule(quotaStatus.resetAt);
    return () => {
      active = false;
      if (timer !== undefined) window.clearTimeout(timer);
    };
  }, [textProviderReady, quotaStatus?.resetAt, refreshQuota]);

  // 1. Initialize Session (Migration & Load)
  useEffect(() => {
    const initializeSession = () => {
        let sessions: ChatSession[] = [];
        try {
            const savedSessions = localStorage.getItem('chat_sessions');
            if (savedSessions) {
                sessions = JSON.parse(savedSessions);
            }
        } catch (e) {
            console.error("Error loading sessions:", e);
        }

        // If we have an activeSessionId, try to load it
        if (activeSessionId) {
            const currentSession = sessions.find(s => s.id === activeSessionId);
            if (currentSession) {
                setMessages(currentSession.messages);
                return;
            }
        }

        // If no active ID or ID not found, create a NEW one or load the most recent
        if (sessions.length === 0) {
            startNewSession();
        } else if (!activeSessionId) {
            const lastSession = sessions.sort((a, b) => b.lastUpdated - a.lastUpdated)[0];
            setActiveSessionId(lastSession.id);
            setMessages(lastSession.messages);
        } else {
            setMessages([getWelcomeMessage()]);
        }
    };

    initializeSession();
  }, [activeSessionId]);

  const getWelcomeMessage = (): Message => ({
      id: 'welcome',
      role: 'model',
      text: t('mahdiyar.messages.welcome'),
      timestamp: Date.now(),
  });

  const startNewSession = () => {
      lastSentModeRef.current = null;
      setContextNotice(false);
      const newId = Date.now().toString();
      setActiveSessionId(newId);
      setMessages([getWelcomeMessage()]);
  };

  // 2. Save Messages to Session
  const saveMessagesToSession = (newMessages: Message[]) => {
      try {
          const savedSessions = localStorage.getItem('chat_sessions');
          let sessions: ChatSession[] = savedSessions ? JSON.parse(savedSessions) : [];
          
          const currentId = activeSessionId || Date.now().toString();
          if (!activeSessionId) setActiveSessionId(currentId);

          const existingIndex = sessions.findIndex(s => s.id === currentId);
          
          // Generate title from first user message if possible
          let title = t('mahdiyar.profile.new_chat');
          const firstUserMsg = newMessages.find(m => m.role === 'user');
          if (firstUserMsg) {
              title = firstUserMsg.text.slice(0, 40) + (firstUserMsg.text.length > 40 ? '...' : '');
          } else if (newMessages[newMessages.length - 1]?.isError) {
              title = t('mahdiyar.profile.new_chat');
          } else if (existingIndex >= 0) {
              title = sessions[existingIndex].title;
          }

          const updatedSession: ChatSession = {
              id: currentId,
              title: title,
              messages: newMessages,
              lastUpdated: Date.now(),
              preview: newMessages[newMessages.length - 1]?.text.slice(0, 60)
          };

          if (existingIndex >= 0) {
              sessions[existingIndex] = updatedSession;
          } else {
              sessions.push(updatedSession);
          }

          localStorage.setItem('chat_sessions', JSON.stringify(sessions));
          setMessages(newMessages);
      } catch (e) {
          console.error("Error saving session:", e);
      }
  };

  // Auto scroll to bottom
  useEffect(() => {
    if (!searchQuery) {
       const container = messagesContainerRef.current;
       if (container) container.scrollTop = container.scrollHeight;
    }
  }, [messages, searchQuery]);

  // Focus search input when opened
  useEffect(() => {
    if (isSearchVisible && searchInputRef.current) {
        searchInputRef.current.focus();
    }
  }, [isSearchVisible]);

  const handleClearHistory = () => {
    if (isClearConfirming) {
      const initialMsg = getWelcomeMessage();
      // Clear ONLY current session
      saveMessagesToSession([initialMsg]);
      lastSentModeRef.current = null;
      setContextNotice(false);
      setSearchQuery('');
      setIsSearchVisible(false);
      setIsClearConfirming(false);
    } else {
      setIsClearConfirming(true);
      setTimeout(() => setIsClearConfirming(false), 3000);
    }
  };

  const handleSend = async () => {
    if (!textProviderReady || !input.trim() || isLoading || sendingRef.current || quotaStatus?.remaining === 0) return;
    sendingRef.current = true;
    setCancelNotice(false);
    // شناسهٔ گفت‌وگوی مبدأ را نگه می‌داریم تا پاسخ دیررس وارد گفت‌وگوی تازه نشود
    const sessionAtSend = activeSessionId;
    const controller = new AbortController();
    abortControllerRef.current = controller;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      text: input.trim(),
      timestamp: Date.now(),
    };

    // Optimistically update UI
    const newHistory = [...messages, userMsg];
    setMessages(newHistory);
    saveMessagesToSession(newHistory); 
    setInput('');
    setIsLoading(true);
    setSearchQuery('');
    setIsSearchVisible(false);

    try {
      if (lastSentModeRef.current !== mode) modeContextStartRef.current = messages.length;
      const requestHistory = lastSentModeRef.current === mode
        ? newHistory.slice(modeContextStartRef.current)
        : [userMsg];
      const response = await sendMessageToGemini(userMsg.text, requestHistory, mode, language, undefined, controller.signal);
      // اگر کاربر در این فاصله گفت‌وگوی تازه باز کرده باشد، پاسخ دور ریخته می‌شود
      if (activeSessionRef.current !== sessionAtSend) return;
      
      const modelMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: response.text,
        image: response.generatedImage,
        sources: response.sources,
        timestamp: Date.now(),
      };
      const finalHistory = [...newHistory, modelMsg];
      setMessages(finalHistory);
      saveMessagesToSession(finalHistory);
      lastSentModeRef.current = mode;
      setContextNotice(false);
    } catch (error) {
      const requestError = error instanceof Error ? error as Error & { diagnosticId?: string } : null;
      // لغو درخواست یا تعویض گفت‌وگو نباید پیام خطا در گفت‌وگوی تازه بنویسد
      if (activeSessionRef.current !== sessionAtSend) return;
      // لغو آگاهانه، خطا نیست: پیام خوش‌بینانه حذف و متن به کادر برمی‌گردد
      if (requestError?.name === 'AI_REQUEST_CANCELLED') {
        setMessages(messages);
        saveMessagesToSession(messages);
        setInput(userMsg.text);
        setCancelNotice(true);
        return;
      }
      setCancelNotice(false);
      setInput(userMsg.text);
      const errorMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: requestError?.name === 'AI_QUOTA_EXHAUSTED'
          ? (language === 'fa' ? 'سهمیهٔ امروز مهدی‌یار تمام شده است. لطفاً فردا دوباره امتحان کنید.' : 'MahdiYar has reached today’s limit. Please try again tomorrow.')
          : requestError?.name === 'AI_SOURCES_UNAVAILABLE'
            ? t('mahdiyar.messages.sources_unavailable')
          : requestError?.name === 'AI_PROVIDER_RATE_LIMITED'
            ? t('mahdiyar.messages.provider_rate_limited')
          : requestError?.name === 'AI_PROVIDER_TIMEOUT'
            ? t('mahdiyar.messages.provider_timeout')
          : requestError?.name === 'AI_INVALID_PROVIDER_RESPONSE'
            ? t('mahdiyar.messages.provider_invalid_response')
          : requestError?.name === 'AI_REQUEST_CANCELLED'
            ? t('mahdiyar.messages.request_cancelled')
          : requestError?.name === 'AI_SERVICE_ERROR'
            ? t('mahdiyar.messages.provider_unavailable')
          : requestError?.name === 'AI_PROVIDER_UNAVAILABLE'
            ? t('mahdiyar.messages.ai_unavailable')
            : t('mahdiyar.messages.error_network'),
        diagnosticId: requestError?.diagnosticId,
        isError: true,
        timestamp: Date.now(),
      };
      const finalHistory = [...messages, errorMsg];
      setMessages(finalHistory);
      saveMessagesToSession(finalHistory);
    } finally {
      sendingRef.current = false;
      abortControllerRef.current = null;
      setIsLoading(false);
      void refreshQuota();
    }
  };

  // لغو آگاهانهٔ درخواست در حال اجرا؛ درخواست سمت سرور هم با AbortSignal بسته می‌شود
  const handleCancelRequest = () => {
    abortControllerRef.current?.abort();
  };

  useEffect(() => () => {
    abortControllerRef.current?.abort();
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const localizedMessages = messages.map(msg =>
    msg.id === 'welcome'
      ? { ...msg, text: textProviderReady
        ? (language === 'fa'
          ? 'سلام، من مهدی‌یار هستم. برای برنامه‌ریزی پروژه یا راهنمایی عمومی سؤال بپرسید. پاسخ متنی از سرور هوش مصنوعی می‌آید؛ پاسخ دینی مستند هنوز آماده نیست.'
          : 'Hello, I’m MahdiYar. Ask about project planning or general guidance. Text answers come from the AI server; sourced religious answers are not available yet.')
        : t('mahdiyar.messages.welcome') }
      : msg
  );

  const filteredMessages = localizedMessages.filter(msg => {
    if (!searchQuery.trim()) return true;
    const query = searchQuery.toLowerCase();
    const textMatch = msg.text.toLowerCase().includes(query);
    const sourceMatch = msg.sources?.some(s => s.title.toLowerCase().includes(query));
    return textMatch || sourceMatch;
  });

  const quotaResetTimes = quotaStatus
    ? {
      tehran: new Intl.DateTimeFormat(language === 'fa' ? 'fa-IR' : 'en-US', {
        timeZone: 'Asia/Tehran', hour: '2-digit', minute: '2-digit',
      }).format(new Date(quotaStatus.resetAt)),
      utc: new Intl.DateTimeFormat(language === 'fa' ? 'fa-IR' : 'en-US', {
        timeZone: 'UTC', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
      }).format(new Date(quotaStatus.resetAt)),
    }
    : null;

  return (
    <>
    <div className="flex flex-col h-[calc(100vh-140px)] supports-[height:100dvh]:h-[calc(100dvh-140px)] bg-white dark:bg-gray-800 rounded-2xl shadow-sm border dark:border-gray-700 overflow-hidden relative transition-colors duration-300">
      {/* Top Bar */}
      <div className="px-4 py-3 border-b dark:border-gray-700 bg-gray-50 dark:bg-gray-900 flex flex-col gap-2 transition-colors duration-300 z-20">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center gap-2">
                <select 
                    value={mode} 
                    onChange={(event) => {
                      const nextMode = event.target.value as ChatMode;
                      if (nextMode !== mode) {
                        modeContextStartRef.current = messages.length;
                        if (lastSentModeRef.current !== null) setContextNotice(true);
                      }
                      setMode(nextMode);
                    }}
                    disabled={isLoading}
                    className="bg-white dark:bg-gray-800 border dark:border-gray-600 text-gray-700 dark:text-gray-200 text-xs rounded-lg focus:ring-islamic-light focus:border-islamic-light block p-2 outline-none cursor-pointer transition-colors"
                >
                    <option value="fast">{t('mahdiyar.modes.fast')}</option>
                    <option value="project">{t('mahdiyar.modes.project')}</option>
                    <option value="product">{t('mahdiyar.modes.product')}</option>
                    <option value="religious" disabled>{t('mahdiyar.modes.religious')}</option>
                </select>
                <div className="text-gray-400 dark:text-gray-500">
                    <Brain size={16} />
                </div>
            </div>

            <div className="flex items-center gap-2">
                <button
                    onClick={() => {
                        setIsSearchVisible(!isSearchVisible);
                        if (!isSearchVisible) setSearchQuery('');
                    }}
                    className={`p-2 rounded-full transition-colors ${isSearchVisible ? 'bg-islamic-light text-white' : 'text-gray-400 hover:text-islamic-dark dark:hover:text-islamic-gold hover:bg-gray-100 dark:hover:bg-gray-700'}`}
                    title={t('mahdiyar.chat.search_placeholder')}
                >
                    <Search size={18} />
                </button>

                <button 
                    onClick={handleClearHistory}
                    className={`p-2 rounded-full transition-all duration-200 flex items-center gap-1 ${
                        isClearConfirming 
                        ? 'bg-red-50 text-red-600 dark:bg-red-900/30 dark:text-red-400 px-3 w-auto ring-1 ring-red-200 dark:ring-red-800' 
                        : 'text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30'
                    }`}
                    title={t('mahdiyar.actions.clear')}
                >
                    {isClearConfirming ? (
                        <>
                            <span className="text-[10px] font-bold whitespace-nowrap">{t('mahdiyar.settings.confirm_reset')}</span>
                            <Trash2 size={14} />
                        </>
                    ) : (
                        <Trash2 size={18} />
                    )}
                </button>
            </div>
          </div>

          {isSearchVisible && (
              <div className="animate-in slide-in-from-top-2 duration-200 w-full">
                  <div className="relative">
                      <input
                        ref={searchInputRef}
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder={t('mahdiyar.chat.search_placeholder')}
                        className="w-full pl-9 pr-4 py-2 text-sm rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-1 focus:ring-islamic-light focus:border-islamic-light outline-none"
                      />
                      <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                      {searchQuery && (
                          <button 
                            onClick={() => setSearchQuery('')}
                            className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                          >
                              <X size={14} />
                          </button>
                      )}
                  </div>
              </div>
          )}
          {contextNotice && (
            <p role="status" data-chat-context-reset className="text-xs text-gray-600 dark:text-gray-300">
              {language === 'fa'
                ? 'حالت عوض شد؛ پیام‌های قبلی فقط در تاریخچه می‌مانند و برای پاسخ بعدی ارسال نمی‌شوند.'
                : 'Mode changed. Earlier messages stay in your history and will not be sent with the next request.'}
            </p>
          )}
          {cancelNotice && (
            <p role="status" data-chat-cancelled className="text-xs font-semibold text-gray-700 dark:text-gray-200">
              {t('mahdiyar.messages.request_cancelled')}
            </p>
          )}
      </div>

      {/* Messages Area */}
      <div ref={messagesContainerRef} className="flex-1 overflow-y-auto p-4 space-y-6 scrollbar-thin scrollbar-thumb-islamic-light/20 dark:scrollbar-thumb-gray-600">
        {filteredMessages.length === 0 && searchQuery ? (
             <div className="flex flex-col items-center justify-center h-full text-gray-400 gap-2 opacity-50">
                 <Search size={32} />
                 <span>{t('mahdiyar.chat.no_results')}</span>
             </div>
        ) : (
            filteredMessages.map((msg) => (
            <MessageBubble key={msg.id} message={msg} highlightTerm={searchQuery} />
            ))
        )}

        {textProviderReady && !searchQuery && !messages.some((message) => message.role === 'user' && !message.isError) && (
          <div className="mx-auto grid w-full max-w-3xl gap-2 sm:grid-cols-3" aria-label={language === 'fa' ? 'پیشنهادهای شروع' : 'Conversation starters'}>
            {starterPrompts.map((prompt) => (
              <button
                key={prompt}
                type="button"
                data-chat-starter
                onClick={() => { setInput(prompt); requestAnimationFrame(() => inputRef.current?.focus()); }}
                className="min-h-11 rounded-xl border border-gray-200 bg-white px-3 py-2 text-start text-sm text-gray-700 shadow-sm transition hover:border-islamic-light hover:bg-gray-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-islamic-light dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100 dark:hover:bg-gray-700"
              >
                {prompt}
              </button>
            ))}
          </div>
        )}
        
        {isLoading && (
          <div className="flex items-center justify-between gap-3">
            <div className="bg-gray-100 dark:bg-gray-700 rounded-2xl rounded-tr-none px-6 py-4 flex items-center gap-3 transition-colors">
               <Loader2 className="animate-spin text-islamic-gold" size={18} />
               <span className="text-xs text-gray-500 dark:text-gray-300 mx-2">
                 {mode === 'project' ? t('mahdiyar.chat.thinking') : t('mahdiyar.chat.writing')}
               </span>
            </div>
            <button
              type="button"
              data-chat-cancel
              onClick={handleCancelRequest}
              aria-label={t('mahdiyar.actions.cancel')}
              className="min-h-11 rounded-xl border border-gray-300 bg-white px-4 text-sm font-semibold text-gray-700 transition hover:border-red-300 hover:text-red-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-islamic-light dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100 dark:hover:text-red-400"
            >
              {t('mahdiyar.actions.cancel')}
            </button>
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="p-4 bg-gray-50 dark:bg-gray-900 border-t dark:border-gray-700 transition-colors duration-300">
        {!textProviderReady ? (
          <p role="status" className="mx-auto mb-3 max-w-3xl rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-sm text-amber-950 dark:border-amber-700 dark:bg-amber-950/40 dark:text-amber-100">
            {t('mahdiyar.messages.ai_unavailable')}
          </p>
        ) : <p role="status" className="mx-auto mb-3 max-w-3xl text-xs text-gray-600 dark:text-gray-300">{language === 'fa'
          ? `متن پیام برای پاسخ به ${textProvider === 'agentrouter' ? 'AgentRouter' : 'Cloudflare Workers AI'} ارسال می‌شود؛ تاریخچه در همین مرورگر ذخیره می‌شود. اطلاعات محرمانه نفرستید.`
          : `Your message is sent to ${textProvider === 'agentrouter' ? 'AgentRouter' : 'Cloudflare Workers AI'} for a response. Chat history is stored in this browser. Do not send sensitive information.`}</p>}
        {quotaStatus && (
          <p role="status" data-chat-quota className="mx-auto mb-3 max-w-3xl text-xs text-gray-600 dark:text-gray-300">
            {language === 'fa'
              ? `ظرفیت امروز: ${new Intl.NumberFormat('fa-IR').format(quotaStatus.remaining)} درخواست؛ بازنشانی ${quotaResetTimes?.tehran} تهران (${quotaResetTimes?.utc} UTC).`
              : `Today: ${new Intl.NumberFormat('en-US').format(quotaStatus.remaining)} requests available; resets at ${quotaResetTimes?.tehran} Tehran (${quotaResetTimes?.utc} UTC).`}
          </p>
        )}
        {quotaStatus?.remaining === 0 && (
          <p role="alert" data-chat-quota-exhausted className="mx-auto mb-3 max-w-3xl rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-sm text-amber-950 dark:border-amber-700 dark:bg-amber-950/40 dark:text-amber-100">
            {language === 'fa'
              ? `سهمیهٔ امروز به پایان رسیده است. کادر نوشتن تا بازنشانی ${quotaResetTimes?.tehran} تهران غیرفعال می‌ماند؛ متن پیش‌نویس شما حفظ می‌شود.`
              : `Today’s quota is used up. The composer stays disabled until ${quotaResetTimes?.tehran} Tehran; your draft text is preserved.`}
          </p>
        )}
        <div className="relative flex items-end gap-3 max-w-3xl mx-auto">
          <textarea
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={t('mahdiyar.chat.placeholder')}
            className="h-14 max-h-32 w-full resize-none rounded-2xl border border-gray-300 bg-white py-4 text-sm shadow-sm transition-colors focus:border-islamic-light focus:outline-none focus:ring-1 focus:ring-islamic-light dark:border-gray-600 dark:bg-gray-800 dark:text-white dark:placeholder-gray-400"
            dir={dir}
            disabled={!textProviderReady || isLoading}
            maxLength={1200}
            rows={1}
          />
          
          <button
            onClick={handleSend}
            aria-label={t('mahdiyar.actions.send')}
            disabled={!textProviderReady || isLoading || quotaStatus?.remaining === 0 || !input.trim()}
            className={`w-14 h-14 rounded-full flex-shrink-0 transition-all duration-200 flex items-center justify-center ${
              !input.trim() || isLoading || quotaStatus?.remaining === 0
                ? 'bg-gray-200 dark:bg-gray-700 text-gray-400 cursor-not-allowed'
                : 'bg-islamic-dark text-white hover:bg-islamic-light shadow-md hover:shadow-lg transform active:scale-95'
            }`}
          >
            {isLoading ? (
              <Loader2 size={24} className="animate-spin" />
            ) : (
              <Send 
                size={22} 
                className={`transition-transform duration-200 ${dir === 'rtl' ? 'scale-x-[-1]' : ''}`} 
              />
            )}
          </button>
        </div>
      </div>
    </div>
    
    </>
  );
};

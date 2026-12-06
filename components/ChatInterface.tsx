
import React, { useState, useRef, useEffect } from 'react';
import { Send, Search, Mic, Headphones, Brain, Globe, Loader2, Trash2, Settings, X, RotateCcw, Paperclip, Image as ImageIcon } from 'lucide-react';
import { Message, ChatMode, ChatSession } from '../types';
import { getTextProviderStatus, sendMessageToGemini, transcribeAudio } from '../services/geminiService';
import { MessageBubble } from './MessageBubble';
import { LiveSession } from './LiveSession';
import { useLanguage } from '../contexts/LanguageContext';
import { useUser } from '../contexts/UserContext';

const AUDIO_PROVIDER_CONFIGURED = false;

export const ChatInterface: React.FC = () => {
  const { t, language, dir } = useLanguage();
  const { voiceSettings, setVoiceSettings, activeSessionId, setActiveSessionId } = useUser();
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [isLiveSessionOpen, setIsLiveSessionOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isSearchVisible, setIsSearchVisible] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mode, setMode] = useState<ChatMode>('fast');
  const [textProviderReady, setTextProviderReady] = useState(false);
  const [isResetConfirming, setIsResetConfirming] = useState(false);
  const [isClearConfirming, setIsClearConfirming] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  
  const [messages, setMessages] = useState<Message[]>([]);

  const messagesContainerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const mimeTypeRef = useRef<string>('audio/webm');
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    let active = true;
    const refresh = () => { void getTextProviderStatus().then((ready) => { if (active) setTextProviderReady(ready); }); };
    refresh();
    window.addEventListener('online', refresh);
    window.addEventListener('offline', refresh);
    return () => { active = false; window.removeEventListener('online', refresh); window.removeEventListener('offline', refresh); };
  }, []);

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
      setSearchQuery('');
      setIsSearchVisible(false);
      setIsClearConfirming(false);
    } else {
      setIsClearConfirming(true);
      setTimeout(() => setIsClearConfirming(false), 3000);
    }
  };

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        // remove data url prefix
        const base64Content = base64String.split(',')[1];
        setSelectedImage(base64Content);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSend = async () => {
    if (!textProviderReady || !input.trim() || isLoading) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      text: input.trim(),
      image: selectedImage || undefined,
      timestamp: Date.now(),
    };

    // Optimistically update UI
    const newHistory = [...messages, userMsg];
    setMessages(newHistory);
    saveMessagesToSession(newHistory); 
    setInput('');
    const imageToSend = selectedImage; // Store current image to send
    setSelectedImage(null); // Clear selected image
    setIsLoading(true);
    setSearchQuery('');
    setIsSearchVisible(false);

    try {
      const response = await sendMessageToGemini(userMsg.text, newHistory, mode, language, imageToSend || undefined);
      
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
    } catch (error) {
      setInput(userMsg.text);
      const requestError = error instanceof Error ? error as Error & { diagnosticId?: string } : null;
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
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const startRecording = async () => {
    if (!AUDIO_PROVIDER_CONFIGURED) {
        const unavailableMessage: Message = {
            id: Date.now().toString(),
            role: 'model',
            text: t('mahdiyar.messages.ai_unavailable'),
            isError: true,
            timestamp: Date.now(),
        };
        const updatedMessages = [...messages, unavailableMessage];
        setMessages(updatedMessages);
        saveMessagesToSession(updatedMessages);
        return;
    }

    try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        
        let mimeType = 'audio/webm';
        if (MediaRecorder.isTypeSupported('audio/webm')) {
            mimeType = 'audio/webm';
        } else if (MediaRecorder.isTypeSupported('audio/mp4')) {
            mimeType = 'audio/mp4';
        } else if (MediaRecorder.isTypeSupported('audio/ogg')) {
            mimeType = 'audio/ogg';
        }
        mimeTypeRef.current = mimeType;

        const mediaRecorder = new MediaRecorder(stream, { mimeType });
        const chunks: BlobPart[] = [];

        mediaRecorder.ondataavailable = (e) => {
            if (e.data.size > 0) chunks.push(e.data);
        };

        mediaRecorder.onstop = async () => {
            const blob = new Blob(chunks, { type: mimeTypeRef.current });
            const reader = new FileReader();
            reader.readAsDataURL(blob);
            reader.onloadend = async () => {
                const base64data = reader.result as string;
                const base64Content = base64data.split(',')[1];
                
                setIsLoading(true);
                try {
                   const transcription = await transcribeAudio(base64Content, mimeTypeRef.current, language);
                   setInput((prev) => prev + (prev ? ' ' : '') + transcription);
                } catch (err) {
                    console.error("Transcription failed", err);
                } finally {
                    setIsLoading(false);
                    stream.getTracks().forEach(t => t.stop());
                }
            };
        };

        mediaRecorderRef.current = mediaRecorder;
        mediaRecorder.start();
        setIsRecording(true);
    } catch (err) {
        console.error("Could not access microphone", err);
        alert(t('mahdiyar.chat.mic_error'));
    }
  };

  const stopRecording = () => {
      if (mediaRecorderRef.current && isRecording) {
          mediaRecorderRef.current.stop();
          setIsRecording(false);
      }
  };
  
  const handleResetSettings = () => {
    if (isResetConfirming) {
        setVoiceSettings({ name: 'Kore', speed: 1.0 });
        setIsResetConfirming(false);
    } else {
        setIsResetConfirming(true);
        setTimeout(() => setIsResetConfirming(false), 3000);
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

  return (
    <>
    <div className="flex flex-col h-[calc(100vh-140px)] bg-white dark:bg-gray-800 rounded-2xl shadow-sm border dark:border-gray-700 overflow-hidden relative transition-colors duration-300">
      {/* Top Bar */}
      <div className="px-4 py-3 border-b dark:border-gray-700 bg-gray-50 dark:bg-gray-900 flex flex-col gap-2 transition-colors duration-300 z-20">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center gap-2">
                <select 
                    value={mode} 
                    onChange={(event) => setMode(event.target.value as ChatMode)}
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
                    onClick={() => setIsSettingsOpen(true)}
                    className="p-2 text-gray-400 hover:text-islamic-dark dark:hover:text-islamic-gold hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors"
                    title={t('mahdiyar.settings.title')}
                >
                    <Settings size={18} />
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
                
                <button 
                    onClick={() => setIsLiveSessionOpen(true)}
                    disabled
                    className="flex items-center gap-2 bg-gradient-to-r from-islamic-gold to-islamic-light text-white px-3 py-1.5 rounded-full text-xs font-bold shadow hover:shadow-md transition-transform active:scale-95"
                >
                    <Headphones size={14} />
                    <span>{t('mahdiyar.actions.live_chat')}</span>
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
            <MessageBubble key={msg.id} message={msg} voiceSettings={voiceSettings} highlightTerm={searchQuery} />
            ))
        )}
        
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-gray-100 dark:bg-gray-700 rounded-2xl rounded-tr-none px-6 py-4 flex items-center gap-3 transition-colors">
               <Loader2 className="animate-spin text-islamic-gold" size={18} />
               <span className="text-xs text-gray-500 dark:text-gray-300 mx-2">
                 {isRecording ? t('mahdiyar.chat.processing') : mode === 'project' ? t('mahdiyar.chat.thinking') : t('mahdiyar.chat.writing')}
               </span>
            </div>
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="p-4 bg-gray-50 dark:bg-gray-900 border-t dark:border-gray-700 transition-colors duration-300">
        {!textProviderReady ? (
          <p role="status" className="mx-auto mb-3 max-w-3xl rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-sm text-amber-950 dark:border-amber-700 dark:bg-amber-950/40 dark:text-amber-100">
            {t('mahdiyar.messages.ai_unavailable')}
          </p>
        ) : <p role="status" className="mx-auto mb-3 max-w-3xl text-xs text-gray-600 dark:text-gray-300">{language === 'fa' ? 'پاسخ متنی با Cloudflare Workers AI پردازش می‌شود؛ اطلاعات محرمانه نفرستید.' : 'Text is processed by Cloudflare Workers AI. Do not send sensitive information.'}</p>}
        {selectedImage && (
            <div className="mb-2 flex items-center gap-2 p-2 bg-white dark:bg-gray-800 rounded-lg border dark:border-gray-600 w-fit animate-in slide-in-from-bottom-2">
                <div className="w-10 h-10 rounded overflow-hidden border border-gray-200 dark:border-gray-600">
                    <img src={`data:image/jpeg;base64,${selectedImage}`} alt="Selected" className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0 px-2">
                    <p className="text-xs text-gray-500 dark:text-gray-400 truncate">Image Attached</p>
                </div>
                <button 
                    onClick={() => setSelectedImage(null)}
                    className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-400"
                >
                    <X size={14} />
                </button>
            </div>
        )}

        <div className="relative flex items-end gap-3 max-w-3xl mx-auto">
          {/* File Input */}
          <input 
              type="file" 
              accept="image/*" 
              className="hidden" 
              ref={fileInputRef} 
              onChange={handleImageSelect}
              disabled
          />
          <button
              onClick={() => fileInputRef.current?.click()}
              disabled
              className="p-3 text-gray-400 hover:text-islamic-dark dark:hover:text-islamic-gold hover:bg-white dark:hover:bg-gray-800 rounded-full transition-colors self-center border border-transparent hover:border-gray-200 dark:hover:border-gray-700"
              title="Attach Image"
          >
              <Paperclip size={20} />
          </button>

          <div className="flex-1 relative flex items-center">
            {isRecording ? (
                <div className="w-full h-14 bg-white dark:bg-gray-800 rounded-2xl border border-red-200 dark:border-red-900/50 flex items-center px-4 shadow-inner transition-colors overflow-hidden">
                    <span className="text-red-500 font-bold text-sm animate-pulse whitespace-nowrap ml-2">
                        {t('mahdiyar.chat.listening')}
                    </span>
                    <div className="flex items-center gap-0.5 h-8 mx-4">
                        <div className="w-1 bg-red-500 rounded-full animate-[pulse_0.8s_ease-in-out_infinite]" style={{ height: '40%' }}></div>
                        <div className="w-1 bg-red-500 rounded-full animate-[pulse_1.2s_ease-in-out_infinite]" style={{ height: '80%' }}></div>
                        <div className="w-1 bg-red-500 rounded-full animate-[pulse_1.0s_ease-in-out_infinite]" style={{ height: '60%' }}></div>
                        <div className="w-1 bg-red-500 rounded-full animate-[pulse_0.6s_ease-in-out_infinite]" style={{ height: '100%' }}></div>
                        <div className="w-1 bg-red-500 rounded-full animate-[pulse_1.5s_ease-in-out_infinite]" style={{ height: '50%' }}></div>
                        <div className="w-1 bg-red-500 rounded-full animate-[pulse_0.9s_ease-in-out_infinite]" style={{ height: '70%' }}></div>
                    </div>
                </div>
            ) : (
                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder={selectedImage ? "Describe how to edit this image..." : t('mahdiyar.chat.placeholder')}
                  className={`w-full py-4 rounded-2xl border-gray-300 dark:border-gray-600 border focus:border-islamic-light focus:ring-1 focus:ring-islamic-light resize-none h-14 max-h-32 focus:outline-none shadow-sm text-sm bg-white dark:bg-gray-800 dark:text-white dark:placeholder-gray-400 transition-colors ${dir === 'rtl' ? 'pl-16 pr-4' : 'pr-16 pl-4'}`}
                  disabled={!textProviderReady || isLoading}
                  maxLength={1200}
                  rows={1}
                />
            )}
            
            <div className={`absolute top-1/2 -translate-y-1/2 z-10 ${dir === 'rtl' ? 'left-3' : 'right-3'}`}>
               <button 
                onClick={isRecording ? stopRecording : startRecording}
                className={`transition-all duration-300 flex items-center justify-center ${
                    isRecording 
                    ? 'w-10 h-10 bg-red-500 text-white rounded-full shadow-lg shadow-red-500/40 scale-110 hover:scale-115 animate-pulse' 
                    : 'p-2 text-gray-400 hover:text-islamic-dark dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full'
                }`}
                title={isRecording ? "Stop Recording" : "Start Recording"}
                disabled
               >
                   <Mic size={isRecording ? 20 : 20} strokeWidth={isRecording ? 2.5 : 2} />
               </button>
            </div>
          </div>
          
          <button
            onClick={handleSend}
            aria-label={t('mahdiyar.actions.send')}
            disabled={!textProviderReady || isLoading || !input.trim() || isRecording}
            className={`w-14 h-14 rounded-full flex-shrink-0 transition-all duration-200 flex items-center justify-center ${
              (!input.trim() && !selectedImage) || isLoading || isRecording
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
    
    {/* Settings Modal (kept same) */}
    {isSettingsOpen && (
      <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 animate-in fade-in duration-200" style={{ zIndex: 100 }}>
        {/* ... Settings Content (omitted for brevity as no changes needed inside) ... */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl w-full max-w-sm overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="p-4 border-b dark:border-gray-700 flex items-center justify-between bg-gray-50 dark:bg-gray-900">
                <h3 className="font-bold text-gray-700 dark:text-gray-200 flex items-center gap-2">
                    <Settings size={18} className="text-islamic-gold" />
                    {t('mahdiyar.settings.title')}
                </h3>
                <button onClick={() => setIsSettingsOpen(false)} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 p-1 rounded-full transition-colors">
                    <X size={20} />
                </button>
            </div>
            {/* Simple voice settings UI */}
             <div className="p-6 space-y-6">
                <div className="space-y-2">
                   <p className="text-sm text-gray-600 dark:text-gray-400">Settings managed globally.</p>
                   <button onClick={handleResetSettings} className="text-red-500 text-sm">Reset Settings</button>
                </div>
             </div>
        </div>
      </div>
    )}

    {/* Live Session Modal */}
    {isLiveSessionOpen && (
        <LiveSession onClose={() => setIsLiveSessionOpen(false)} voiceSettings={voiceSettings} />
    )}
    </>
  );
};

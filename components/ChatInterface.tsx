
import React, { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, AlertCircle, Mic, Headphones, Zap, Brain, Globe, Loader2, Trash2, Settings, X, RotateCcw, Search, Check, UserRound, User } from 'lucide-react';
import { Message, ChatMode, ChatSession } from '../types';
import { sendMessageToGemini, transcribeAudio } from '../services/geminiService';
import { MessageBubble } from './MessageBubble';
import { LiveSession } from './LiveSession';
import { useLanguage } from '../contexts/LanguageContext';
import { useUser } from '../contexts/UserContext';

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
  const [mode, setMode] = useState<ChatMode>('research');
  const [isResetConfirming, setIsResetConfirming] = useState(false);
  const [isClearConfirming, setIsClearConfirming] = useState(false);
  
  const [messages, setMessages] = useState<Message[]>([]);

  const bottomRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const mimeTypeRef = useRef<string>('audio/webm');

  // 1. Initialize Session (Migration & Load)
  useEffect(() => {
    const initializeSession = () => {
        let sessions: ChatSession[] = [];
        try {
            const savedSessions = localStorage.getItem('chat_sessions');
            if (savedSessions) {
                sessions = JSON.parse(savedSessions);
            } else {
                // Migration: Check for legacy 'chat_history'
                const legacyHistory = localStorage.getItem('chat_history');
                if (legacyHistory) {
                    const legacyMessages: Message[] = JSON.parse(legacyHistory);
                    if (legacyMessages.length > 0) {
                        const legacySession: ChatSession = {
                            id: 'legacy-' + Date.now(),
                            title: 'Saved Conversation',
                            messages: legacyMessages,
                            lastUpdated: Date.now()
                        };
                        sessions = [legacySession];
                        localStorage.setItem('chat_sessions', JSON.stringify(sessions));
                        localStorage.removeItem('chat_history'); // Clean up
                    }
                }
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
            // Totally new user or reset
            startNewSession();
        } else if (!activeSessionId) {
            // Default to most recent if not explicitly navigating
            // But per requirement 1, user might want new chat. 
            // The requirement says "New Chat button should start empty". 
            // If we just landed here, let's check if we should show empty or last.
            // Usually apps show last conversation. Let's show last for continuity, 
            // but `ProfileView` handles the "New Chat" logic by setting a new ID.
            const lastSession = sessions.sort((a, b) => b.lastUpdated - a.lastUpdated)[0];
            setActiveSessionId(lastSession.id);
            setMessages(lastSession.messages);
        } else {
            // Active ID set (e.g. from Profile "New Chat"), but not in list yet -> New Session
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
       bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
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

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      text: input.trim(),
      timestamp: Date.now(),
    };

    // Optimistically update UI
    const newHistory = [...messages, userMsg];
    setMessages(newHistory);
    saveMessagesToSession(newHistory); // Save immediately so title updates
    setInput('');
    setIsLoading(true);
    setSearchQuery('');
    setIsSearchVisible(false);

    try {
      const response = await sendMessageToGemini(userMsg.text, newHistory, mode, language);
      
      const modelMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: response.text,
        sources: response.sources,
        timestamp: Date.now(),
      };
      const finalHistory = [...newHistory, modelMsg];
      setMessages(finalHistory);
      saveMessagesToSession(finalHistory);
    } catch (error) {
      const errorMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: t('mahdiyar.messages.error_network'),
        isError: true,
        timestamp: Date.now(),
      };
      const finalHistory = [...newHistory, errorMsg];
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

  const voices = [
    { id: 'Kore', gender: 'female' },
    { id: 'Puck', gender: 'male' },
    { id: 'Charon', gender: 'male' },
    { id: 'Fenrir', gender: 'male' },
    { id: 'Zephyr', gender: 'female' },
  ];

  const filteredMessages = messages.filter(msg => {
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
                    onChange={(e) => setMode(e.target.value as ChatMode)}
                    className="bg-white dark:bg-gray-800 border dark:border-gray-600 text-gray-700 dark:text-gray-200 text-xs rounded-lg focus:ring-islamic-light focus:border-islamic-light block p-2 outline-none cursor-pointer transition-colors"
                >
                    <option value="research">{t('mahdiyar.modes.research')}</option>
                    <option value="deep">{t('mahdiyar.modes.deep')}</option>
                    <option value="fast">{t('mahdiyar.modes.fast')}</option>
                </select>
                <div className="text-gray-400 dark:text-gray-500">
                    {mode === 'research' && <Globe size={16} />}
                    {mode === 'deep' && <Brain size={16} />}
                    {mode === 'fast' && <Zap size={16} />}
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
      <div className="flex-1 overflow-y-auto p-4 space-y-6 scrollbar-thin scrollbar-thumb-islamic-light/20 dark:scrollbar-thumb-gray-600">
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
                 {isRecording ? t('mahdiyar.chat.processing') : mode === 'deep' ? t('mahdiyar.chat.thinking') : t('mahdiyar.chat.writing')}
               </span>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 bg-gray-50 dark:bg-gray-900 border-t dark:border-gray-700 transition-colors duration-300">
        <div className="relative flex items-end gap-3 max-w-3xl mx-auto">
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
                  placeholder={t('mahdiyar.chat.placeholder')}
                  className={`w-full py-4 rounded-2xl border-gray-300 dark:border-gray-600 border focus:border-islamic-light focus:ring-1 focus:ring-islamic-light resize-none h-14 max-h-32 focus:outline-none shadow-sm text-sm bg-white dark:bg-gray-800 dark:text-white dark:placeholder-gray-400 transition-colors ${dir === 'rtl' ? 'pl-16 pr-4' : 'pr-16 pl-4'}`}
                  disabled={isLoading}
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
                disabled={isLoading}
               >
                   <Mic size={isRecording ? 20 : 20} strokeWidth={isRecording ? 2.5 : 2} />
               </button>
            </div>
          </div>
          
          <button
            onClick={handleSend}
            disabled={isLoading || !input.trim() || isRecording}
            className={`w-14 h-14 rounded-full flex-shrink-0 transition-all duration-200 flex items-center justify-center ${
              !input.trim() || isLoading || isRecording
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
    
    {/* Settings Modal */}
    {isSettingsOpen && (
      <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 animate-in fade-in duration-200" style={{ zIndex: 100 }}>
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl w-full max-w-sm overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="p-4 border-b dark:border-gray-700 flex items-center justify-between bg-gray-50 dark:bg-gray-900">
                <h3 className="font-bold text-gray-700 dark:text-gray-200 flex items-center gap-2">
                    <Settings size={18} className="text-islamic-gold" />
                    {t('mahdiyar.settings.title')}
                </h3>
                <div className="flex items-center gap-2">
                    <button 
                        onClick={handleResetSettings}
                        className={`p-1 rounded-full transition-all duration-200 flex items-center gap-1 ${
                            isResetConfirming 
                            ? 'text-red-500 bg-red-50 dark:bg-red-900/20 hover:bg-red-100 dark:hover:bg-red-900/40 px-2' 
                            : 'text-gray-400 hover:text-islamic-dark dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-700'
                        }`}
                        title={t('mahdiyar.settings.reset')}
                    >
                        {isResetConfirming ? (
                            <>
                                <span className="text-[10px] font-bold">{t('mahdiyar.settings.confirm_reset')}</span>
                                <AlertCircle size={16} />
                            </>
                        ) : (
                            <RotateCcw size={18} />
                        )}
                    </button>
                    <button onClick={() => setIsSettingsOpen(false)} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 p-1 rounded-full transition-colors">
                        <X size={20} />
                    </button>
                </div>
            </div>
            
            <div className="p-6 space-y-6">
                <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300 block">{t('mahdiyar.settings.voice')}</label>
                    <div className="grid grid-cols-2 gap-2">
                        {voices.map((v) => {
                            const isSelected = voiceSettings.name === v.id;
                            return (
                                <button
                                    key={v.id}
                                    onClick={() => setVoiceSettings({...voiceSettings, name: v.id})}
                                    title={t('mahdiyar.settings.voice_tooltip')}
                                    className={`px-3 py-2 rounded-lg text-xs font-medium border transition-all flex items-center justify-center gap-2 relative overflow-hidden ${
                                        isSelected
                                        ? 'bg-islamic-light text-white border-islamic-light shadow-md ring-2 ring-islamic-light/20 ring-offset-1 scale-[1.02]' 
                                        : 'bg-white dark:bg-gray-700 text-gray-600 dark:text-gray-300 border-gray-200 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-600'
                                    }`}
                                >
                                    {isSelected && <Check size={12} className="absolute left-1.5 top-1/2 -translate-y-1/2 opacity-80" />}
                                    <span className={isSelected ? 'ml-2' : ''}>
                                      {v.gender === 'female' ? <UserRound size={14} className="opacity-70 inline-block mx-1" /> : <User size={14} className="opacity-70 inline-block mx-1" />}
                                      <span className="truncate">{t(`mahdiyar.settings.voice_names.${v.id}`)}</span>
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                </div>

                <div className="space-y-3" title={t('mahdiyar.settings.speed_tooltip')}>
                    <div className="flex justify-between items-center">
                        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">{t('mahdiyar.settings.speed')}</label>
                        <span className="text-xs font-bold text-islamic-dark dark:text-islamic-gold font-mono bg-islamic-gold/10 px-2 py-0.5 rounded border border-islamic-gold/20">
                            {voiceSettings.speed}x
                        </span>
                    </div>
                    <div className="relative h-10 flex items-center">
                        <input 
                            type="range" 
                            min="0.5" 
                            max="2.0" 
                            step="0.1"
                            value={voiceSettings.speed}
                            onChange={(e) => setVoiceSettings({...voiceSettings, speed: parseFloat(e.target.value)})}
                            className="w-full h-2 bg-gray-200 dark:bg-gray-600 rounded-lg appearance-none cursor-pointer accent-islamic-dark dark:accent-islamic-gold"
                        />
                         <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-0.5 h-3 bg-gray-400 pointer-events-none opacity-50"></div>
                    </div>
                    <div className="flex justify-between text-[10px] text-gray-400 px-1 font-mono">
                        <span>0.5x</span>
                        <span className="font-bold text-gray-500 dark:text-gray-400">1.0x</span>
                        <span>1.5x</span>
                        <span>2.0x</span>
                    </div>
                </div>
            </div>

            <div className="p-4 bg-gray-50 dark:bg-gray-900 flex justify-end">
                <button 
                    onClick={() => setIsSettingsOpen(false)}
                    className="bg-islamic-dark text-white px-6 py-2 rounded-lg hover:bg-islamic-light transition-colors text-sm font-medium shadow-sm w-full sm:w-auto"
                >
                    {t('mahdiyar.settings.close')}
                </button>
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

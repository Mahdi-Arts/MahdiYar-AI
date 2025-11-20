
import React, { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, AlertCircle, Mic, Headphones, Zap, Brain, Globe, Loader2, Trash2, Settings, X, RotateCcw, User, UserRound, Check } from 'lucide-react';
import { Message, ChatMode, VoiceSettings } from '../types';
import { sendMessageToGemini, transcribeAudio } from '../services/geminiService';
import { MessageBubble } from './MessageBubble';
import { LiveSession } from './LiveSession';
import { useLanguage } from '../contexts/LanguageContext';

export const ChatInterface: React.FC = () => {
  const { t, language, dir } = useLanguage();
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [isLiveSessionOpen, setIsLiveSessionOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [mode, setMode] = useState<ChatMode>('research');
  const [voiceSettings, setVoiceSettings] = useState<VoiceSettings>({ name: 'Kore', speed: 1.0 });
  const [isResetConfirming, setIsResetConfirming] = useState(false);
  
  const [messages, setMessages] = useState<Message[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('chat_history');
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch (e) {
          console.error("Failed to load chat history", e);
        }
      }
    }
    return [];
  });

  // Update welcome message if it's the only message or chat is empty
  useEffect(() => {
    const welcomeText = t('mahdiyar.messages.welcome');
    
    setMessages(prevMessages => {
      if (prevMessages.length === 0) {
        return [{
          id: 'welcome',
          role: 'model',
          text: welcomeText,
          timestamp: Date.now(),
        }];
      } else if (prevMessages.length === 1 && prevMessages[0].id === 'welcome') {
        // Update existing welcome message to new language
        return [{
          ...prevMessages[0],
          text: welcomeText
        }];
      }
      return prevMessages;
    });
  }, [language, t]); // Run when language changes

  const bottomRef = useRef<HTMLDivElement>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const mimeTypeRef = useRef<string>('audio/webm');

  // Persist chat history
  useEffect(() => {
    localStorage.setItem('chat_history', JSON.stringify(messages));
  }, [messages]);

  // Auto scroll to bottom
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleClearHistory = () => {
    if (window.confirm(t('mahdiyar.actions.clear_confirm'))) {
      const initialMsg: Message = {
        id: 'welcome',
        role: 'model',
        text: t('mahdiyar.messages.welcome'),
        timestamp: Date.now(),
      };
      setMessages([initialMsg]);
      localStorage.removeItem('chat_history');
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

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      // Pass language to service
      const response = await sendMessageToGemini(userMsg.text, messages, mode, language);
      
      const modelMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: response.text,
        sources: response.sources,
        timestamp: Date.now(),
      };
      setMessages((prev) => [...prev, modelMsg]);
    } catch (error) {
      const errorMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: t('mahdiyar.messages.error_network'),
        isError: true,
        timestamp: Date.now(),
      };
      setMessages((prev) => [...prev, errorMsg]);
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
        
        // Determine supported mime type
        let mimeType = 'audio/webm'; // default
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
            
            // Helper to read blob as base64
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

  return (
    <>
    <div className="flex flex-col h-[calc(100vh-140px)] bg-white rounded-2xl shadow-sm border overflow-hidden relative">
      {/* Top Bar: Mode Selector & Live Button */}
      <div className="px-4 py-3 border-b bg-gray-50 flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <select 
                value={mode} 
                onChange={(e) => setMode(e.target.value as ChatMode)}
                className="bg-white border text-gray-700 text-xs rounded-lg focus:ring-islamic-light focus:border-islamic-light block p-2 outline-none cursor-pointer"
            >
                <option value="research">{t('mahdiyar.modes.research')}</option>
                <option value="deep">{t('mahdiyar.modes.deep')}</option>
                <option value="fast">{t('mahdiyar.modes.fast')}</option>
            </select>
            <div className="text-gray-400">
                {mode === 'research' && <Globe size={16} />}
                {mode === 'deep' && <Brain size={16} />}
                {mode === 'fast' && <Zap size={16} />}
            </div>
          </div>

          <div className="flex items-center gap-2">
              <button
                onClick={() => setIsSettingsOpen(true)}
                className="p-2 text-gray-400 hover:text-islamic-dark hover:bg-gray-100 rounded-full transition-colors"
                title={t('mahdiyar.settings.title')}
              >
                <Settings size={18} />
              </button>

              <button 
                onClick={handleClearHistory}
                className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors"
                title={t('mahdiyar.actions.clear')}
              >
                <Trash2 size={18} />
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

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6 scrollbar-thin scrollbar-thumb-islamic-light/20">
        {messages.map((msg) => (
          <MessageBubble key={msg.id} message={msg} voiceSettings={voiceSettings} />
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-gray-100 rounded-2xl rounded-tr-none px-6 py-4 flex items-center gap-3">
               <Loader2 className="animate-spin text-islamic-gold" size={18} />
               <span className="text-xs text-gray-500 mx-2">
                 {isRecording ? t('mahdiyar.chat.processing') : mode === 'deep' ? t('mahdiyar.chat.thinking') : t('mahdiyar.chat.writing')}
               </span>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 bg-gray-50 border-t">
        <div className="relative flex items-end gap-3 max-w-3xl mx-auto">
          <div className="flex-1 relative">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={isRecording ? t('mahdiyar.chat.listening') : t('mahdiyar.chat.placeholder')}
              className="w-full p-4 pl-12 rounded-2xl border-gray-300 border focus:border-islamic-light focus:ring-1 focus:ring-islamic-light resize-none h-14 max-h-32 focus:outline-none shadow-sm text-sm bg-white"
              disabled={isLoading || isRecording}
              rows={1}
            />
            <div className={`absolute bottom-3 flex gap-2 ${dir === 'rtl' ? 'left-3' : 'right-3'}`}>
               <button 
                onClick={isRecording ? stopRecording : startRecording}
                className={`transition-colors ${isRecording ? 'text-red-500 animate-pulse' : 'text-gray-400 hover:text-islamic-dark'}`}
                title="Mic"
                disabled={isLoading}
               >
                   <Mic size={20} />
               </button>
            </div>
          </div>
          
          <button
            onClick={handleSend}
            disabled={isLoading || !input.trim() || isRecording}
            className={`w-14 h-14 rounded-full flex-shrink-0 transition-all duration-200 flex items-center justify-center ${
              !input.trim() || isLoading || isRecording
                ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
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
        <div className="bg-white rounded-2xl shadow-xl w-full max-w-sm overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="p-4 border-b flex items-center justify-between bg-gray-50">
                <h3 className="font-bold text-gray-700 flex items-center gap-2">
                    <Settings size={18} className="text-islamic-gold" />
                    {t('mahdiyar.settings.title')}
                </h3>
                <div className="flex items-center gap-2">
                    <button 
                        onClick={handleResetSettings}
                        className={`p-1 rounded-full transition-all duration-200 flex items-center gap-1 ${
                            isResetConfirming 
                            ? 'text-red-500 bg-red-50 hover:bg-red-100 px-2' 
                            : 'text-gray-400 hover:text-islamic-dark hover:bg-gray-100'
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
                    <button onClick={() => setIsSettingsOpen(false)} className="text-gray-400 hover:text-gray-600 hover:bg-gray-100 p-1 rounded-full transition-colors">
                        <X size={20} />
                    </button>
                </div>
            </div>
            
            <div className="p-6 space-y-6">
                {/* Voice Selection */}
                <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 block">{t('mahdiyar.settings.voice')}</label>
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
                                        : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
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

                {/* Speed Control */}
                <div className="space-y-3" title={t('mahdiyar.settings.speed_tooltip')}>
                    <div className="flex justify-between items-center">
                        <label className="text-sm font-medium text-gray-700">{t('mahdiyar.settings.speed')}</label>
                        <span className="text-xs font-bold text-islamic-dark font-mono bg-islamic-gold/10 px-2 py-0.5 rounded border border-islamic-gold/20">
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
                            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-islamic-dark"
                        />
                         {/* Center Tick for 1.0x */}
                         <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-0.5 h-3 bg-gray-400 pointer-events-none opacity-50"></div>
                    </div>
                    <div className="flex justify-between text-[10px] text-gray-400 px-1 font-mono">
                        <span>0.5x</span>
                        <span className="font-bold text-gray-500">1.0x</span>
                        <span>1.5x</span>
                        <span>2.0x</span>
                    </div>
                </div>
            </div>

            <div className="p-4 bg-gray-50 flex justify-end">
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

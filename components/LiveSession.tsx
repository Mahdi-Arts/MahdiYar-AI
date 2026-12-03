
import React, { useEffect, useRef, useState } from 'react';
import { X, Mic, MicOff, Volume2, Loader2, ScrollText, Search, MessageSquare } from 'lucide-react';
import { ai, AI_PROVIDER_CONFIGURED, getLanguageName } from '../services/geminiService';
import type { LiveServerMessage, Modality } from '@google/genai';
import { VoiceSettings, Message } from '../types';
import { useLanguage } from '../contexts/LanguageContext';
import { MessageBubble } from './MessageBubble';

interface LiveSessionProps {
  onClose: () => void;
  voiceSettings?: VoiceSettings;
}

export const LiveSession: React.FC<LiveSessionProps> = ({ onClose, voiceSettings = { name: 'Kore', speed: 1.0 } }) => {
  const { t, language, dir } = useLanguage();
  const [status, setStatus] = useState<'connecting' | 'connected' | 'error' | 'unavailable'>('connecting');
  const [isMicMuted, setIsMicMuted] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [showHistory, setShowHistory] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Refs for managing audio context and state within closures
  const audioContextRef = useRef<AudioContext | null>(null);
  const inputSourceRef = useRef<MediaStreamAudioSourceNode | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const outputContextRef = useRef<AudioContext | null>(null);
  const outputNodeRef = useRef<GainNode | null>(null);
  const nextStartTimeRef = useRef<number>(0);
  const sourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());
  const sessionRef = useRef<any>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const isMicMutedRef = useRef(false);
  
  const currentInputTransRef = useRef('');
  const currentOutputTransRef = useRef('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Sync ref with state
  useEffect(() => {
    isMicMutedRef.current = isMicMuted;
  }, [isMicMuted]);

  // Auto-scroll history
  useEffect(() => {
    if (showHistory) {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, showHistory]);

  const cleanup = () => {
    if (sessionRef.current) {
        sessionRef.current.then((s: any) => s.close()).catch(() => {});
    }
    sourcesRef.current.forEach(source => {
      try { source.stop(); } catch (e) {}
    });
    sourcesRef.current.clear();

    if (audioContextRef.current) audioContextRef.current.close();
    if (outputContextRef.current) outputContextRef.current.close();
    if (streamRef.current) streamRef.current.getTracks().forEach(track => track.stop());
  };

  useEffect(() => {
    let mounted = true;

    const startSession = async () => {
      if (!AI_PROVIDER_CONFIGURED) {
        setStatus('unavailable');
        return;
      }
      try {
        // 1. Setup Audio Contexts
        const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
        audioContextRef.current = new AudioContextClass({ sampleRate: 16000 });
        outputContextRef.current = new AudioContextClass({ sampleRate: 24000 });
        outputNodeRef.current = outputContextRef.current.createGain();
        outputNodeRef.current.connect(outputContextRef.current.destination);

        // 2. Get User Media
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        streamRef.current = stream;

        // 3. Connect to Gemini Live
        const langName = getLanguageName(language);
        const systemInstruction = `You are MahdiYar, a helpful Islamic AI Assistant. Conversing in ${langName}. Keep responses concise for voice chat.`;

        const sessionPromise = ai.live.connect({
          model: 'gemini-2.5-flash-native-audio-preview-09-2025',
          config: {
            responseModalities: ['AUDIO' as Modality],
            speechConfig: {
              voiceConfig: { prebuiltVoiceConfig: { voiceName: voiceSettings.name } },
            },
            systemInstruction: systemInstruction,
            inputAudioTranscription: {},
            outputAudioTranscription: {},
          },
          callbacks: {
            onopen: () => {
              if (!mounted) return;
              setStatus('connected');
              
              // Start Input Streaming
              const source = audioContextRef.current!.createMediaStreamSource(stream);
              inputSourceRef.current = source;
              
              const processor = audioContextRef.current!.createScriptProcessor(4096, 1, 1);
              processor.onaudioprocess = (e) => {
                // Critical: Check ref here to stop sending data immediately
                if (isMicMutedRef.current) return;

                const inputData = e.inputBuffer.getChannelData(0);
                const pcm16 = new Int16Array(inputData.length);
                for (let i = 0; i < inputData.length; i++) {
                  pcm16[i] = inputData[i] * 32768;
                }
                const uint8 = new Uint8Array(pcm16.buffer);
                const base64 = btoa(String.fromCharCode.apply(null, Array.from(uint8)));
                
                sessionPromise.then(session => {
                    session.sendRealtimeInput({
                        media: {
                            mimeType: 'audio/pcm;rate=16000',
                            data: base64
                        }
                    });
                });
              };
              
              source.connect(processor);
              processor.connect(audioContextRef.current!.destination);
              processorRef.current = processor;
            },
            onmessage: async (msg: LiveServerMessage) => {
              if (!mounted) return;

              // Handle Transcriptions
              if (msg.serverContent?.inputTranscription?.text) {
                 currentInputTransRef.current += msg.serverContent.inputTranscription.text;
              }
              if (msg.serverContent?.outputTranscription?.text) {
                 currentOutputTransRef.current += msg.serverContent.outputTranscription.text;
              }

              // Handle Turn Complete (Commit to History)
              if (msg.serverContent?.turnComplete) {
                 const userText = currentInputTransRef.current.trim();
                 const modelText = currentOutputTransRef.current.trim();
                 
                 if (userText || modelText) {
                     setMessages(prev => {
                        const newMsgs = [...prev];
                        if (userText) {
                            newMsgs.push({
                                id: Date.now().toString() + '-user',
                                role: 'user',
                                text: userText,
                                timestamp: Date.now()
                            });
                        }
                        if (modelText) {
                             newMsgs.push({
                                id: Date.now().toString() + '-model',
                                role: 'model',
                                text: modelText,
                                timestamp: Date.now()
                            });
                        }
                        return newMsgs;
                     });
                 }
                 
                 currentInputTransRef.current = '';
                 currentOutputTransRef.current = '';
              }

              // Handle Audio Output
              const audioData = msg.serverContent?.modelTurn?.parts?.[0]?.inlineData?.data;
              if (audioData && outputContextRef.current) {
                const binaryString = atob(audioData);
                const bytes = new Uint8Array(binaryString.length);
                for (let i = 0; i < binaryString.length; i++) {
                  bytes[i] = binaryString.charCodeAt(i);
                }
                
                const pcm16 = new Int16Array(bytes.buffer);
                const float32 = new Float32Array(pcm16.length);
                for (let i = 0; i < pcm16.length; i++) {
                  float32[i] = pcm16[i] / 32768.0;
                }

                const buffer = outputContextRef.current.createBuffer(1, float32.length, 24000);
                buffer.getChannelData(0).set(float32);
                
                const source = outputContextRef.current.createBufferSource();
                source.buffer = buffer;
                source.connect(outputNodeRef.current!);
                
                const currentTime = outputContextRef.current.currentTime;
                if (nextStartTimeRef.current < currentTime) {
                  nextStartTimeRef.current = currentTime;
                }
                
                source.start(nextStartTimeRef.current);
                nextStartTimeRef.current += buffer.duration;
                
                sourcesRef.current.add(source);
                source.onended = () => sourcesRef.current.delete(source);
              }
            },
            onclose: () => {
               console.log('Session closed');
            },
            onerror: (err) => {
               console.error('Session error', err);
               setStatus('error');
            }
          }
        });
        sessionRef.current = sessionPromise;

      } catch (error) {
        console.error("Failed to start live session", error);
        setStatus('error');
      }
    };

    startSession();

    return () => {
      mounted = false;
      cleanup();
    };
  }, [language, voiceSettings.name]);

  const toggleMic = () => {
    setIsMicMuted(!isMicMuted);
  };

  const filteredMessages = messages.filter(msg => {
    if (!searchQuery) return true;
    return msg.text.toLowerCase().includes(searchQuery.toLowerCase());
  });

  return (
    <div className="fixed inset-0 z-[9999] bg-white dark:bg-gray-900 flex flex-col md:flex-row animate-in fade-in duration-300">
      {/* Close Button - Optimized for Highest Layer & Visibility */}
      <button 
        onClick={onClose}
        className={`absolute top-20 md:top-24 ${dir === 'rtl' ? 'right-8 md:right-10' : 'left-8 md:left-10'} z-[10000] p-2 bg-white/60 dark:bg-gray-800/60 backdrop-blur-md border border-gray-200 dark:border-gray-600 shadow-xl rounded-full text-gray-700 dark:text-gray-200 transition-all duration-200 opacity-60 hover:opacity-100 hover:bg-red-600 hover:text-white hover:border-red-600 hover:scale-110 active:scale-95 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 dark:focus:ring-offset-gray-900 group`}
        aria-label={t('mahdiyar.settings.close')}
      >
        <X size={20} strokeWidth={2.5} />
      </button>

      {/* Left/Main Panel - Visualizer */}
      <div className={`relative flex-1 flex flex-col items-center justify-center p-8 transition-all duration-500 ${showHistory ? 'md:w-1/2 lg:w-2/5' : 'w-full'}`}>
        <div className="max-w-md w-full flex flex-col items-center gap-12">
            <div className="text-center space-y-4">
                <h2 className="text-2xl font-bold text-islamic-dark dark:text-islamic-gold">{t('mahdiyar.live.connected')}</h2>
                <p className={`text-gray-500 dark:text-gray-400 ${isMicMuted ? '' : 'animate-pulse'}`}>
                    {status === 'connecting' ? t('mahdiyar.live.connecting') : 
                     status === 'unavailable' ? t('mahdiyar.live.unavailable') :
                     status === 'error' ? t('mahdiyar.live.error') :
                     isMicMuted ? t('mahdiyar.live.muted') : t('mahdiyar.live.listening')}
                </p>
            </div>

            {/* Visualizer Animation */}
            <div className="relative w-48 h-48 flex items-center justify-center">
                {status === 'connected' && (
                    <>
                        <div className={`absolute inset-0 bg-islamic-gold/20 rounded-full animate-ping ${isMicMuted ? 'hidden' : ''}`} style={{ animationDuration: '2s' }}></div>
                        <div className={`absolute inset-4 bg-islamic-gold/20 rounded-full animate-ping ${isMicMuted ? 'hidden' : ''}`} style={{ animationDuration: '1.5s', animationDelay: '0.5s' }}></div>
                    </>
                )}
                <div className={`relative w-32 h-32 rounded-full shadow-2xl flex items-center justify-center z-10 transition-colors duration-300 ${isMicMuted ? 'bg-gray-400 dark:bg-gray-600' : 'bg-gradient-to-br from-islamic-dark to-islamic-light'}`}>
                    {status === 'connecting' ? (
                        <Loader2 className="text-white animate-spin" size={48} />
                    ) : isMicMuted ? (
                        <MicOff className="text-white" size={48} />
                    ) : (
                        <Volume2 className="text-white scale-110" size={48} />
                    )}
                </div>
            </div>

            {/* Controls */}
            <div className="flex items-center gap-6">
                <button 
                    onClick={() => setShowHistory(!showHistory)}
                    className={`p-4 rounded-full transition-all ${showHistory ? 'bg-islamic-light text-white shadow-lg scale-110' : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'}`}
                    title="Conversation History"
                >
                    <ScrollText size={24} />
                </button>

                <button 
                    onClick={toggleMic}
                    className={`p-6 rounded-full shadow-xl transition-all transform hover:scale-105 ${
                        isMicMuted 
                        ? 'bg-red-500 text-white hover:bg-red-600 ring-4 ring-red-200 dark:ring-red-900/30' 
                        : 'bg-white dark:bg-gray-800 text-islamic-dark dark:text-islamic-gold border-2 border-islamic-light/20 hover:border-islamic-light'
                    }`}
                >
                    {isMicMuted ? <MicOff size={32} /> : <Mic size={32} />}
                </button>
            </div>
        </div>
      </div>

      {/* Right/Side Panel - History */}
      {showHistory && (
          <div className="w-full md:w-1/2 lg:w-3/5 h-[50vh] md:h-full bg-gray-50 dark:bg-gray-800 border-t md:border-t-0 md:border-l dark:border-gray-700 shadow-2xl flex flex-col animate-in slide-in-from-bottom-10 md:slide-in-from-right-10 duration-300 z-40">
              <div className="p-4 border-b dark:border-gray-700 bg-white dark:bg-gray-900 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-islamic-dark dark:text-islamic-gold font-bold">
                      <MessageSquare size={20} />
                      <span>Conversation History</span>
                  </div>
                  <div className="relative flex-1 max-w-xs">
                      <input 
                        type="text" 
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder={t('mahdiyar.chat.search_placeholder')}
                        className="w-full pl-9 pr-3 py-1.5 text-sm rounded-lg bg-gray-100 dark:bg-gray-800 border-none focus:ring-1 focus:ring-islamic-light outline-none text-gray-800 dark:text-gray-200"
                      />
                      <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  </div>
                  <button onClick={() => setShowHistory(false)} className="md:hidden p-2 text-gray-500">
                      <X size={20} />
                  </button>
              </div>
              
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  {filteredMessages.length === 0 ? (
                      <div className="h-full flex flex-col items-center justify-center text-gray-400 gap-2 opacity-60">
                          <ScrollText size={40} strokeWidth={1.5} />
                          <p className="text-sm">No conversation yet</p>
                      </div>
                  ) : (
                      filteredMessages.map((msg) => (
                          <MessageBubble key={msg.id} message={msg} voiceSettings={voiceSettings} highlightTerm={searchQuery} />
                      ))
                  )}
                  <div ref={messagesEndRef} />
              </div>
          </div>
      )}
    </div>
  );
};

import React, { useEffect, useRef, useState } from 'react';
import { X, Mic, MicOff, Volume2, Loader2 } from 'lucide-react';
import { ai, getLanguageName } from '../services/geminiService';
import { LiveServerMessage, Modality } from '@google/genai';
import { VoiceSettings } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

interface LiveSessionProps {
  onClose: () => void;
  voiceSettings?: VoiceSettings;
}

export const LiveSession: React.FC<LiveSessionProps> = ({ onClose, voiceSettings = { name: 'Kore', speed: 1.0 } }) => {
  const { t, language } = useLanguage();
  const [status, setStatus] = useState<'connecting' | 'connected' | 'error'>('connecting');
  const [isMicMuted, setIsMicMuted] = useState(false);
  
  const audioContextRef = useRef<AudioContext | null>(null);
  const inputSourceRef = useRef<MediaStreamAudioSourceNode | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const outputContextRef = useRef<AudioContext | null>(null);
  const outputNodeRef = useRef<GainNode | null>(null);
  const nextStartTimeRef = useRef<number>(0);
  const sourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());
  const sessionRef = useRef<any>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const cleanup = () => {
    if (sessionRef.current) {
       // Attempt cleanup if needed
    }
    sourcesRef.current.forEach(source => {
      try { source.stop(); } catch (e) {}
    });
    sourcesRef.current.clear();

    if (audioContextRef.current) audioContextRef.current.close();
    if (outputContextRef.current) outputContextRef.current.close();
    if (streamRef.current) streamRef.current.getTracks().forEach(track => track.stop());
    if (inputSourceRef.current) inputSourceRef.current.disconnect();
    if (processorRef.current) {
        processorRef.current.disconnect();
        processorRef.current.onaudioprocess = null;
    }
  };

  useEffect(() => {
    let mounted = true;

    const startSession = async () => {
      try {
        const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
        const inputCtx = new AudioContextClass({ sampleRate: 16000 });
        audioContextRef.current = inputCtx;

        const outputCtx = new AudioContextClass({ sampleRate: 24000 });
        outputContextRef.current = outputCtx;
        outputNodeRef.current = outputCtx.createGain();
        outputNodeRef.current.connect(outputCtx.destination);

        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        streamRef.current = stream;
        
        const langName = getLanguageName(language);

        const sessionPromise = ai.live.connect({
          model: 'gemini-2.5-flash-native-audio-preview-09-2025',
          config: {
            responseModalities: [Modality.AUDIO],
            speechConfig: {
              voiceConfig: { prebuiltVoiceConfig: { voiceName: voiceSettings.name } },
            },
            systemInstruction: `You are MahdiYar. An Islamic audio assistant. Speak in ${langName} language. Be concise, polite, and helpful.`,
          },
          callbacks: {
            onopen: () => {
              if (!mounted) return;
              setStatus('connected');
              
              const source = inputCtx.createMediaStreamSource(stream);
              inputSourceRef.current = source;
              
              const processor = inputCtx.createScriptProcessor(4096, 1, 1);
              processorRef.current = processor;

              processor.onaudioprocess = (e) => {
                if (isMicMuted) return;
                const inputData = e.inputBuffer.getChannelData(0);
                const pcmData = floatTo16BitPCM(inputData);
                const base64Data = arrayBufferToBase64(pcmData);

                sessionPromise.then(session => {
                    session.sendRealtimeInput({
                        media: {
                            mimeType: 'audio/pcm;rate=16000',
                            data: base64Data
                        }
                    });
                });
              };

              source.connect(processor);
              processor.connect(inputCtx.destination);
            },
            onmessage: async (msg: LiveServerMessage) => {
              if (!mounted) return;
              
              const base64Audio = msg.serverContent?.modelTurn?.parts?.[0]?.inlineData?.data;
              if (base64Audio && outputCtx) {
                try {
                  const audioData = base64ToArrayBuffer(base64Audio);
                  const pcm16 = new Int16Array(audioData);
                  const float32 = new Float32Array(pcm16.length);
                  for (let i=0; i<pcm16.length; i++) {
                      float32[i] = pcm16[i] / 32768;
                  }
                  
                  const buffer = outputCtx.createBuffer(1, float32.length, 24000);
                  buffer.getChannelData(0).set(float32);
                  
                  const now = outputCtx.currentTime;
                  if (nextStartTimeRef.current < now) {
                      nextStartTimeRef.current = now;
                  }
                  
                  const source = outputCtx.createBufferSource();
                  source.buffer = buffer;
                  source.connect(outputNodeRef.current!);
                  source.start(nextStartTimeRef.current);
                  
                  nextStartTimeRef.current += buffer.duration;
                  
                  sourcesRef.current.add(source);
                  source.onended = () => {
                      sourcesRef.current.delete(source);
                  };

                } catch (e) {
                  console.error("Error decoding audio", e);
                }
              }

              if (msg.serverContent?.interrupted) {
                 sourcesRef.current.forEach(s => s.stop());
                 sourcesRef.current.clear();
                 nextStartTimeRef.current = 0;
              }
            },
            onclose: () => {
                console.log("Session Closed");
            },
            onerror: (e) => {
                console.error("Session Error", e);
                if(mounted) setStatus('error');
            }
          }
        });
        
        sessionRef.current = sessionPromise;

      } catch (err) {
        console.error("Failed to start session", err);
        if(mounted) setStatus('error');
      }
    };

    startSession();

    return () => {
      mounted = false;
      cleanup();
    };
  }, [language, voiceSettings]);

  const floatTo16BitPCM = (input: Float32Array) => {
    const output = new Int16Array(input.length);
    for (let i = 0; i < input.length; i++) {
        const s = Math.max(-1, Math.min(1, input[i]));
        output[i] = s < 0 ? s * 0x8000 : s * 0x7FFF;
    }
    return output.buffer;
  };

  const arrayBufferToBase64 = (buffer: ArrayBuffer) => {
    let binary = '';
    const bytes = new Uint8Array(buffer);
    const len = bytes.byteLength;
    for (let i = 0; i < len; i++) {
        binary += String.fromCharCode(bytes[i]);
    }
    return window.btoa(binary);
  };

  const base64ToArrayBuffer = (base64: string) => {
    const binaryString = window.atob(base64);
    const len = binaryString.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
        bytes[i] = binaryString.charCodeAt(i);
    }
    return bytes.buffer;
  };

  return (
    <div className="fixed inset-0 bg-islamic-dark/95 z-50 flex flex-col items-center justify-center text-white backdrop-blur-sm animate-in fade-in duration-300">
      <div className="absolute top-6 right-6">
        <button onClick={onClose} className="p-3 hover:bg-white/10 rounded-full transition-colors">
          <X size={32} />
        </button>
      </div>

      <div className="flex flex-col items-center gap-8 max-w-md w-full px-6 text-center">
        <div className="relative">
            {status === 'connected' && (
                <>
                    <div className="absolute inset-0 bg-islamic-gold rounded-full animate-ping opacity-20 delay-75"></div>
                    <div className="absolute inset-0 bg-islamic-light rounded-full animate-ping opacity-20 delay-300"></div>
                </>
            )}
            
            <div className="w-32 h-32 rounded-full bg-gradient-to-tr from-islamic-light to-islamic-dark border-4 border-islamic-gold flex items-center justify-center shadow-2xl relative z-10">
                {status === 'connecting' ? (
                    <Loader2 size={48} className="animate-spin text-islamic-gold" />
                ) : status === 'error' ? (
                    <span className="text-4xl">⚠️</span>
                ) : (
                    <Volume2 size={48} className={`text-white ${status === 'connected' ? 'animate-pulse' : ''}`} />
                )}
            </div>
        </div>

        <div className="space-y-2">
          <h2 className="text-2xl font-bold font-sans">
            {status === 'connecting' ? t('mahdiyar.live.connecting') : 
             status === 'error' ? t('mahdiyar.live.error') : 
             t('mahdiyar.live.connected')}
          </h2>
          <p className="text-white/60 text-sm">
             {status === 'connected' ? t('mahdiyar.live.listening') : t('mahdiyar.live.wait')}
          </p>
        </div>

        {status === 'connected' && (
            <div className="flex items-center gap-6 mt-8">
                <button 
                    onClick={() => setIsMicMuted(!isMicMuted)}
                    className={`p-6 rounded-full transition-all duration-200 ${isMicMuted ? 'bg-red-500/20 text-red-400 border-2 border-red-500/50' : 'bg-white/10 text-white border-2 border-white/20 hover:bg-white/20'}`}
                >
                    {isMicMuted ? <MicOff size={32} /> : <Mic size={32} />}
                </button>
            </div>
        )}
        
        {status === 'error' && (
            <button onClick={onClose} className="mt-4 bg-white text-islamic-dark px-6 py-2 rounded-full font-bold">
                {t('mahdiyar.live.back')}
            </button>
        )}
      </div>
    </div>
  );
};
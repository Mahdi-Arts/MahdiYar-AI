import React, { useState } from 'react';
import { Message, VoiceSettings } from '../types';
import { User, Bot, ExternalLink, Book, Volume2, Loader2, Share2 } from 'lucide-react';
import { generateSpeech } from '../services/geminiService';
import { useLanguage } from '../contexts/LanguageContext';

interface MessageBubbleProps {
  message: Message;
  voiceSettings?: VoiceSettings;
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({ message, voiceSettings = { name: 'Kore', speed: 1.0 } }) => {
  const { t } = useLanguage();
  const isUser = message.role === 'user';
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoadingAudio, setIsLoadingAudio] = useState(false);

  const handlePlayAudio = async () => {
    if (isPlaying || isLoadingAudio) return;

    setIsLoadingAudio(true);
    try {
        const rawPcmBuffer = await generateSpeech(message.text, voiceSettings);
        
        const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
        const audioContext = new AudioContextClass({ sampleRate: 24000 });
        
        // Manually decode raw PCM data (16-bit signed integer, 24kHz, mono)
        // The Gemini API returns raw PCM bytes, not a standard container like WAV/MP3.
        // audioContext.decodeAudioData fails on raw PCM, so we convert manually.
        const pcm16 = new Int16Array(rawPcmBuffer);
        const float32 = new Float32Array(pcm16.length);
        
        for (let i = 0; i < pcm16.length; i++) {
            // Normalize Int16 (-32768 to 32767) to Float32 (-1.0 to 1.0)
            float32[i] = pcm16[i] / 32768.0;
        }
        
        const buffer = audioContext.createBuffer(1, float32.length, 24000);
        buffer.getChannelData(0).set(float32);

        const source = audioContext.createBufferSource();
        source.buffer = buffer;
        
        // Apply playback speed
        if (voiceSettings?.speed) {
          source.playbackRate.value = voiceSettings.speed;
        }

        source.connect(audioContext.destination);
        
        setIsPlaying(true);
        source.start(0);
        
        source.onended = () => {
          setIsPlaying(false);
          audioContext.close();
        };
    } catch (error) {
        console.error("TTS Error", error);
        setIsPlaying(false);
        alert(t('mahdiyar.messages.error_generic'));
    } finally {
        setIsLoadingAudio(false);
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: t('mahdiyar.actions.share_title'),
          text: message.text,
        });
      } catch (err) {
        console.error('Share failed', err);
      }
    } else {
       // Fallback to clipboard if share API is not available
       try {
          await navigator.clipboard.writeText(message.text);
          alert(t('mahdiyar.actions.copied'));
       } catch (err) {
          console.error('Clipboard failed', err);
       }
    }
  };

  return (
    <div className={`flex w-full ${isUser ? 'justify-end' : 'justify-start'} animate-in fade-in slide-in-from-bottom-2 duration-300`}>
      <div className={`flex max-w-[90%] md:max-w-[80%] gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
        
        {/* Avatar */}
        <div className={`w-9 h-9 md:w-10 md:h-10 rounded-full flex items-center justify-center flex-shrink-0 shadow-sm mt-1 transition-all duration-300 ${
          isUser 
            ? 'bg-gray-100 text-gray-500 border border-gray-200' 
            : 'bg-islamic-dark text-islamic-gold border-2 border-islamic-gold/20 ring-2 ring-islamic-light/10'
        }`}>
          {isUser ? <User size={18} strokeWidth={2} /> : <Bot size={20} strokeWidth={2} />}
        </div>

        <div className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}>
          <div className={`px-4 py-3 rounded-2xl shadow-sm text-sm md:text-base leading-relaxed ${
            isUser 
              ? 'bg-islamic-light text-white rounded-tr-none' 
              : message.isError 
                ? 'bg-red-50 text-red-800 border border-red-100 rounded-tl-none'
                : 'bg-white text-gray-800 border border-gray-100 rounded-tl-none'
          }`}>
            <p className="whitespace-pre-wrap">{message.text}</p>
            
            {/* Sources */}
            {!isUser && message.sources && message.sources.length > 0 && (
              <div className="mt-3 pt-3 border-t border-gray-100">
                <p className="text-xs font-bold text-gray-500 mb-2 flex items-center gap-1">
                   <Book size={12} /> {t('mahdiyar.messages.sources')}
                </p>
                <div className="flex flex-wrap gap-2">
                  {message.sources.map((source, idx) => (
                    <a 
                      key={idx}
                      href={source.uri}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-xs bg-gray-50 hover:bg-gray-100 text-islamic-dark border border-gray-200 px-2 py-1 rounded-md transition-colors truncate max-w-[200px]"
                    >
                      <ExternalLink size={10} />
                      <span className="truncate">{source.title}</span>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Actions */}
          {!isUser && !message.isError && (
             <div className="flex items-center gap-2 mt-1 px-1">
                <button 
                  onClick={handlePlayAudio}
                  disabled={isLoadingAudio}
                  className={`p-1.5 rounded-full hover:bg-gray-100 transition-colors text-gray-400 hover:text-islamic-dark ${isPlaying ? 'text-islamic-gold animate-pulse' : ''}`}
                  title={t('mahdiyar.actions.read_aloud')}
                >
                  {isLoadingAudio ? <Loader2 size={14} className="animate-spin" /> : <Volume2 size={14} />}
                </button>
                
                <button 
                  onClick={handleShare}
                  className="p-1.5 rounded-full hover:bg-gray-100 transition-colors text-gray-400 hover:text-islamic-dark"
                  title={t('mahdiyar.actions.share')}
                >
                  <Share2 size={14} />
                </button>
             </div>
          )}
          
          <span className="text-[10px] text-gray-400 mt-1 px-1 opacity-70">
            {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
        </div>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { Message, VoiceSettings } from '../types';
import { User, Bot, ExternalLink, Book, Volume2, Loader2, Share2 } from 'lucide-react';
import { generateSpeech } from '../services/geminiService';
import { useLanguage } from '../contexts/LanguageContext';
import { useUser } from '../contexts/UserContext';
import { UserAvatar } from './AvatarSystem';

interface MessageBubbleProps {
  message: Message;
  voiceSettings?: VoiceSettings;
  highlightTerm?: string;
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({ message, voiceSettings = { name: 'Kore', speed: 1.0 }, highlightTerm = '' }) => {
  const { t } = useLanguage();
  const { profile } = useUser();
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
        
        const pcm16 = new Int16Array(rawPcmBuffer);
        const float32 = new Float32Array(pcm16.length);
        
        for (let i = 0; i < pcm16.length; i++) {
            float32[i] = pcm16[i] / 32768.0;
        }
        
        const buffer = audioContext.createBuffer(1, float32.length, 24000);
        buffer.getChannelData(0).set(float32);

        const source = audioContext.createBufferSource();
        source.buffer = buffer;
        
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
       try {
          await navigator.clipboard.writeText(message.text);
          alert(t('mahdiyar.actions.copied'));
       } catch (err) {
          console.error('Clipboard failed', err);
       }
    }
  };

  const escapeRegExp = (string: string) => {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  };

  const renderHighlightedText = (text: string, term: string) => {
    if (!term.trim()) return text;
    
    const escapedTerm = escapeRegExp(term);
    const parts = text.split(new RegExp(`(${escapedTerm})`, 'gi'));
    
    return parts.map((part, i) => 
        part.toLowerCase() === term.toLowerCase() ? 
            <mark key={i} className="bg-yellow-200 dark:bg-yellow-600/50 dark:text-white rounded px-0.5 text-inherit">{part}</mark> : 
            part
    );
  };

  return (
    <div className={`flex w-full ${isUser ? 'justify-end' : 'justify-start'} animate-in fade-in slide-in-from-bottom-2 duration-300`}>
      <div className={`flex max-w-[90%] md:max-w-[80%] gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
        
        {/* Avatar */}
        <div className={`w-9 h-9 md:w-10 md:h-10 rounded-full flex items-center justify-center flex-shrink-0 shadow-sm mt-1 transition-all duration-300 overflow-hidden ${
          isUser 
            ? 'bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-300 border border-gray-200 dark:border-gray-600' 
            : 'bg-islamic-dark text-islamic-gold border-2 border-islamic-gold/20 ring-2 ring-islamic-light/10'
        }`}>
          {isUser ? (
             profile.avatar ? (
                 <UserAvatar avatarId={profile.avatar} size="100%" />
             ) : (
                 <User size={18} strokeWidth={2} />
             )
          ) : <Bot size={20} strokeWidth={2} />}
        </div>

        <div className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}>
          <div className={`px-4 py-3 rounded-2xl shadow-sm text-sm md:text-base leading-relaxed transition-colors ${
            isUser 
              ? 'bg-islamic-light text-white rounded-tr-none' 
              : message.isError 
                ? 'bg-red-50 dark:bg-red-900/20 text-red-800 dark:text-red-200 border border-red-100 dark:border-red-900/30 rounded-tl-none'
                : 'bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-100 border border-gray-100 dark:border-gray-600 rounded-tl-none'
          }`}>
            <p className="whitespace-pre-wrap">
                {renderHighlightedText(message.text, highlightTerm)}
            </p>
            
            {/* Sources */}
            {!isUser && message.sources && message.sources.length > 0 && (
              <div className="mt-3 pt-3 border-t border-gray-100 dark:border-gray-600">
                <p className="text-xs font-bold text-gray-500 dark:text-gray-400 mb-2 flex items-center gap-1">
                   <Book size={12} /> {t('mahdiyar.messages.sources')}
                </p>
                <div className="flex flex-wrap gap-2">
                  {message.sources.map((source, idx) => (
                    <a 
                      key={idx}
                      href={source.uri}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-xs bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-600 text-islamic-dark dark:text-islamic-gold border border-gray-200 dark:border-gray-500 px-2 py-1 rounded-md transition-colors truncate max-w-[200px]"
                    >
                      <ExternalLink size={10} />
                      <span className="truncate">
                        {renderHighlightedText(source.title, highlightTerm)}
                      </span>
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
                  className={`p-1.5 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-gray-400 hover:text-islamic-dark dark:hover:text-white ${isPlaying ? 'text-islamic-gold animate-pulse' : ''}`}
                  title={t('mahdiyar.actions.read_aloud')}
                >
                  {isLoadingAudio ? <Loader2 size={14} className="animate-spin" /> : <Volume2 size={14} />}
                </button>
                
                <button 
                  onClick={handleShare}
                  className="p-1.5 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-gray-400 hover:text-islamic-dark dark:hover:text-white"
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

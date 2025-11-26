
import React, { useState, useEffect } from 'react';
import { 
  User, Settings, BarChart2, Volume2, UserRound, Globe, History, Calendar, 
  MessageSquare, Trash2, Moon, Sun, Download, ShieldAlert, Save, Camera, X, 
  Check, Plus, MessageCircle, AlertCircle, ChevronLeft, ChevronRight 
} from 'lucide-react';
import { useUser } from '../contexts/UserContext';
import { useLanguage } from '../contexts/LanguageContext';
import { useTheme } from '../contexts/ThemeContext';
import { AppView, ChatSession } from '../types';
import { AVATAR_PRESETS, UserAvatar } from './AvatarSystem';

interface ProfileViewProps {
  onViewChange?: (view: AppView) => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({ onViewChange }) => {
  const { t, language, setLanguage, dir } = useLanguage();
  const { profile, updateProfile, voiceSettings, setVoiceSettings, setActiveSessionId } = useUser();
  const { theme, toggleTheme } = useTheme();
  
  const [stats, setStats] = useState({ totalMessages: 0, lastActive: '' });
  const [nameInput, setNameInput] = useState(profile.name);
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [isAvatarModalOpen, setIsAvatarModalOpen] = useState(false);
  const [isResetAllConfirming, setIsResetAllConfirming] = useState(false);
  const [isClearHistoryConfirming, setIsClearHistoryConfirming] = useState(false);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  useEffect(() => {
    loadData();
  }, [language]);

  const loadData = () => {
    if (typeof window !== 'undefined') {
      const savedSessions = localStorage.getItem('chat_sessions');
      if (savedSessions) {
        try {
          const parsedSessions: ChatSession[] = JSON.parse(savedSessions);
          // Sort by last updated descending
          const sortedSessions = parsedSessions.sort((a, b) => b.lastUpdated - a.lastUpdated);
          setSessions(sortedSessions);

          const totalMsgs = sortedSessions.reduce((acc, s) => acc + s.messages.filter(m => m.role === 'user').length, 0);
          const lastActivity = sortedSessions.length > 0 
            ? new Date(sortedSessions[0].lastUpdated).toLocaleDateString(language === 'fa' ? 'fa-IR' : 'en-US')
            : '-';
          
          setStats({
            totalMessages: totalMsgs,
            lastActive: lastActivity
          });
        } catch (e) {
          console.error("Failed to parse sessions", e);
        }
      } else {
        setStats({ totalMessages: 0, lastActive: '-' });
        setSessions([]);
      }
    }
  };

  const handleNameSave = () => {
    updateProfile({ name: nameInput });
  };

  const handleExport = () => {
    if (sessions.length === 0) {
        alert(t('mahdiyar.profile.no_history'));
        return;
    }

    try {
        const locale = language === 'fa' ? 'fa-IR' : 'en-US';
        let content = `${t('mahdiyar.app.title')} - ${t('mahdiyar.profile.export_chat')}\n`;
        content += `${t('mahdiyar.profile.joined')}: ${new Date().toLocaleDateString(locale)}\n`;
        content += "==================================================\n\n";

        sessions.forEach(session => {
            content += `CHAT SESSION: ${session.title} (${new Date(session.lastUpdated).toLocaleString(locale)})\n`;
            content += "--------------------------------------------------\n";
            session.messages.forEach(msg => {
                const role = msg.role === 'user' ? (profile.name || t('mahdiyar.profile.guest')) : t('mahdiyar.app.title');
                const time = new Date(msg.timestamp).toLocaleString(locale);
                content += `[${time}] ${role}:\n${msg.text}\n\n`;
            });
            content += "\n==================================================\n\n";
        });

        const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `mahdiyar-history-${new Date().toISOString().split('T')[0]}.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    } catch (e) {
        console.error("Export error", e);
        alert("Failed to generate export file.");
    }
  };

  const handleDeleteSession = (e: React.MouseEvent, sessionId: string) => {
    e.stopPropagation();
    
    if (deleteConfirmId === sessionId) {
        const newSessions = sessions.filter(s => s.id !== sessionId);
        localStorage.setItem('chat_sessions', JSON.stringify(newSessions));
        loadData();
        setDeleteConfirmId(null);
        // If deleting active session, clear active ID if it matches
        if (typeof window !== 'undefined' && localStorage.getItem('activeSessionId') === sessionId) {
             setActiveSessionId(null);
        }
    } else {
        setDeleteConfirmId(sessionId);
        setTimeout(() => setDeleteConfirmId(null), 3000);
    }
  };

  const handleClearHistory = () => {
      if (isClearHistoryConfirming) {
          localStorage.removeItem('chat_sessions');
          localStorage.removeItem('chat_history'); // Just in case
          setStats({ totalMessages: 0, lastActive: '-' });
          setSessions([]);
          setIsClearHistoryConfirming(false);
          setActiveSessionId(null);
      } else {
          setIsClearHistoryConfirming(true);
          setTimeout(() => setIsClearHistoryConfirming(false), 3000);
      }
  };

  const handleResetAll = () => {
    if (isResetAllConfirming) {
        localStorage.clear();
        
        updateProfile({ name: '', avatar: undefined, joinedAt: Date.now() });
        setNameInput('');
        setVoiceSettings({ name: 'Kore', speed: 1.0 });
        setLanguage('fa');
        if (theme === 'dark') toggleTheme();
        
        setStats({ totalMessages: 0, lastActive: '-' });
        setSessions([]);
        setActiveSessionId(null);
        
        setIsResetAllConfirming(false);
    } else {
        setIsResetAllConfirming(true);
        setTimeout(() => setIsResetAllConfirming(false), 3000);
    }
  };

  const selectAvatar = (id: string) => {
      updateProfile({ avatar: id });
  };
  
  const handleNewChat = () => {
      // Set active ID to a new ID, ChatInterface will handle creation
      const newId = Date.now().toString();
      setActiveSessionId(newId);
      if (onViewChange) onViewChange('chat');
  };

  const handleOpenSession = (sessionId: string) => {
      setActiveSessionId(sessionId);
      if (onViewChange) onViewChange('chat');
  };

  const voices = [
    { id: 'Kore', gender: 'female' },
    { id: 'Puck', gender: 'male' },
    { id: 'Charon', gender: 'male' },
    { id: 'Fenrir', gender: 'male' },
    { id: 'Zephyr', gender: 'female' },
  ];

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500 transition-colors pb-8">
        
        {/* Header */}
        <div className="bg-islamic-bg dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 p-6 md:p-8 flex items-center gap-6 relative overflow-hidden">
             <div className="absolute top-0 right-0 p-10 opacity-5 dark:opacity-10 text-islamic-dark dark:text-islamic-gold pointer-events-none">
                 <User size={150} />
             </div>
             
             <div className="relative group cursor-pointer" onClick={() => setIsAvatarModalOpen(true)}>
                <div className="w-24 h-24 rounded-2xl bg-white dark:bg-gray-800 flex items-center justify-center shadow-xl ring-4 ring-white dark:ring-gray-800 z-10 transition-transform transform group-hover:scale-105 overflow-hidden">
                    <UserAvatar avatarId={profile.avatar} size="100%" className="w-full h-full" />
                </div>
                <div className="absolute bottom-0 right-0 bg-white dark:bg-gray-700 rounded-full p-1.5 shadow-md z-20 border border-gray-200 dark:border-gray-600 text-islamic-dark dark:text-islamic-gold hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors">
                    <Camera size={16} />
                </div>
             </div>
             
             <div className="z-10 flex-1">
                 <h1 className="text-3xl font-bold text-islamic-dark dark:text-islamic-gold mb-1">{profile.name || t('mahdiyar.profile.guest')}</h1>
                 <p className="text-gray-500 dark:text-gray-400 text-sm flex items-center gap-2 opacity-80">
                     <Calendar size={14} /> 
                     <span>{t('mahdiyar.profile.joined')}: {new Date(profile.joinedAt).toLocaleDateString(language === 'fa' ? 'fa-IR' : 'en-US')}</span>
                 </p>
             </div>
        </div>

        {/* Avatar Selection Modal */}
        {isAvatarModalOpen && (
            <div className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
                <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-2xl w-full max-w-xl flex flex-col overflow-hidden border border-gray-200 dark:border-gray-700 animate-in zoom-in-95 slide-in-from-bottom-4 duration-300">
                    <div className="px-5 py-4 border-b dark:border-gray-700 flex justify-between items-center bg-gray-50/80 dark:bg-gray-800/80 backdrop-blur sticky top-0 z-20">
                        <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100 flex items-center gap-2">
                            <Camera size={20} className="text-islamic-gold" />
                            {t('mahdiyar.profile.change_avatar')}
                        </h3>
                        <button onClick={() => setIsAvatarModalOpen(false)} className="p-1.5 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors text-gray-500 dark:text-gray-400"><X size={20} /></button>
                    </div>
                    <div className="p-6 bg-white dark:bg-gray-900 overflow-y-auto">
                        <div className="grid grid-cols-4 gap-4">
                            {AVATAR_PRESETS.map((avatar) => (
                                <button key={avatar.id} onClick={() => selectAvatar(avatar.id)} className={`group relative aspect-square rounded-2xl transition-all duration-300 outline-none ${profile.avatar === avatar.id ? 'ring-4 ring-islamic-gold ring-offset-2 dark:ring-offset-gray-900 shadow-xl scale-105 z-10' : 'opacity-70 hover:opacity-100 hover:scale-105 hover:shadow-md hover:ring-2 hover:ring-islamic-gold/20'}`}>
                                    <UserAvatar avatarId={avatar.id} size="100%" className="rounded-2xl shadow-sm" />
                                    {profile.avatar === avatar.id && (<div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none animate-in zoom-in duration-300"><div className="bg-islamic-gold text-white rounded-full p-1.5 shadow-lg backdrop-blur-sm bg-opacity-90"><Check size={20} strokeWidth={3} /></div></div>)}
                                </button>
                            ))}
                        </div>
                    </div>
                    <div className="p-4 bg-gray-50 dark:bg-gray-800 border-t dark:border-gray-700 flex justify-end">
                        <button onClick={() => setIsAvatarModalOpen(false)} className="px-6 py-2 bg-islamic-dark text-white rounded-xl font-bold shadow hover:bg-islamic-light transition-colors active:scale-95 text-sm">{t('mahdiyar.settings.close')}</button>
                    </div>
                </div>
            </div>
        )}

        <div className="p-6 md:p-8 grid gap-8">
            {/* 1. Personal Info */}
            <section className="space-y-4">
                <h2 className="flex items-center gap-2 text-lg font-bold text-gray-800 dark:text-gray-200 border-b dark:border-gray-700 pb-2">
                    <UserRound size={20} className="text-islamic-gold" />
                    {t('mahdiyar.profile.personal_info')}
                </h2>
                <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">{t('mahdiyar.profile.name_label')}</label>
                        <div className="flex gap-2">
                            <input 
                                type="text" 
                                value={nameInput}
                                onChange={(e) => setNameInput(e.target.value)}
                                placeholder={t('mahdiyar.profile.name_placeholder')}
                                className="flex-1 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-600 rounded-xl px-4 py-2.5 text-gray-800 dark:text-gray-200 focus:ring-2 focus:ring-islamic-light/50 focus:border-islamic-light outline-none transition-all"
                            />
                            <button onClick={handleNameSave} className="bg-islamic-dark text-white px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-islamic-light transition-colors flex items-center gap-2 shadow-sm">
                                <Save size={16} />
                                {t('mahdiyar.profile.save')}
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* 2. Preferences */}
            <section className="space-y-4">
                <h2 className="flex items-center gap-2 text-lg font-bold text-gray-800 dark:text-gray-200 border-b dark:border-gray-700 pb-2">
                    <Settings size={20} className="text-islamic-gold" />
                    {t('mahdiyar.profile.preferences')}
                </h2>
                <div className="grid md:grid-cols-2 gap-6">
                    <div className="bg-gray-50 dark:bg-gray-900/40 p-5 rounded-2xl border border-gray-100 dark:border-gray-700/50 hover:border-islamic-light/30 transition-colors">
                        <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300 font-bold">
                                <Globe size={18} className="text-islamic-gold" />
                                {t('mahdiyar.profile.language')}
                            </div>
                        </div>
                        <select value={language} onChange={(e) => setLanguage(e.target.value as any)} className="w-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-xl p-2.5 text-sm text-gray-800 dark:text-gray-200 outline-none focus:ring-2 focus:ring-islamic-light/20 cursor-pointer">
                            <option value="fa">فارسی (Persian)</option>
                            <option value="en">English</option>
                            <option value="ar">العربية (Arabic)</option>
                            <option value="tr">Türkçe (Turkish)</option>
                            <option value="de">Deutsch (German)</option>
                            <option value="fr">Français (French)</option>
                            <option value="es">Español (Spanish)</option>
                            <option value="ru">Русский (Russian)</option>
                            <option value="zh">中文 (Chinese)</option>
                            <option value="it">Italiano (Italian)</option>
                        </select>
                    </div>
                    <div className="bg-gray-50 dark:bg-gray-900/40 p-5 rounded-2xl border border-gray-100 dark:border-gray-700/50 hover:border-islamic-light/30 transition-colors">
                        <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300 font-bold">
                                {theme === 'light' ? <Sun size={18} className="text-amber-500" /> : <Moon size={18} className="text-blue-400" />}
                                {t('mahdiyar.profile.appearance')}
                            </div>
                        </div>
                        <div className="flex gap-2 p-1 bg-gray-200 dark:bg-gray-800 rounded-xl">
                            <button onClick={() => theme === 'dark' && toggleTheme()} className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all flex items-center justify-center gap-2 ${theme === 'light' ? 'bg-white text-gray-800 shadow-sm' : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'}`}><Sun size={14} />{t('mahdiyar.profile.theme_light')}</button>
                            <button onClick={() => theme === 'light' && toggleTheme()} className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all flex items-center justify-center gap-2 ${theme === 'dark' ? 'bg-gray-700 text-white shadow-sm' : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'}`}><Moon size={14} />{t('mahdiyar.profile.theme_dark')}</button>
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. Voice Settings */}
            <section className="space-y-4">
                <h2 className="flex items-center gap-2 text-lg font-bold text-gray-800 dark:text-gray-200 border-b dark:border-gray-700 pb-2">
                    <Volume2 size={20} className="text-islamic-gold" />
                    {t('mahdiyar.settings.title')}
                </h2>
                <div className="bg-gray-50 dark:bg-gray-900/40 p-5 rounded-2xl border border-gray-100 dark:border-gray-700/50">
                     <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                        <span className="text-sm text-gray-600 dark:text-gray-400">{t('mahdiyar.settings.voice_tooltip')}</span>
                        <div className="flex items-center gap-3 bg-white dark:bg-gray-800 px-3 py-1.5 rounded-lg border dark:border-gray-700">
                             <span className="text-xs text-gray-500">{t('mahdiyar.settings.speed')}</span>
                             <input type="range" min="0.5" max="2.0" step="0.1" value={voiceSettings.speed} onChange={(e) => setVoiceSettings({...voiceSettings, speed: parseFloat(e.target.value)})} className="w-24 h-1.5 bg-gray-200 dark:bg-gray-600 rounded-lg appearance-none cursor-pointer accent-islamic-gold" />
                             <span className="text-xs font-mono font-bold w-8 text-right">{voiceSettings.speed}x</span>
                        </div>
                     </div>
                     <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                        {voices.map((v) => (
                            <button key={v.id} onClick={() => setVoiceSettings({...voiceSettings, name: v.id})} className={`px-3 py-3 rounded-xl text-sm font-medium border transition-all flex flex-col items-center gap-2 relative group ${voiceSettings.name === v.id ? 'bg-islamic-light text-white border-islamic-light shadow-md ring-2 ring-islamic-light/20' : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 border-gray-200 dark:border-gray-600 hover:border-islamic-gold/50'}`}>
                                <div className={`p-2 rounded-full ${voiceSettings.name === v.id ? 'bg-white/20' : 'bg-gray-100 dark:bg-gray-700'}`}>{v.gender === 'female' ? <UserRound size={18} /> : <User size={18} />}</div>
                                <span className="truncate w-full text-center">{t(`mahdiyar.settings.voice_names.${v.id}`)}</span>
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* 4. Stats & Recent Chats */}
            <section className="space-y-4">
                <h2 className="flex items-center gap-2 text-lg font-bold text-gray-800 dark:text-gray-200 border-b dark:border-gray-700 pb-2">
                    <BarChart2 size={20} className="text-islamic-gold" />
                    {t('mahdiyar.profile.stats')}
                </h2>
                
                <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 p-5 rounded-2xl border border-blue-100 dark:border-blue-900/30 flex flex-col items-center text-center">
                        <span className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-1">{stats.totalMessages}</span>
                        <span className="text-xs font-medium text-blue-800 dark:text-blue-200 uppercase tracking-wide opacity-70">{t('mahdiyar.profile.total_msg')}</span>
                    </div>
                    <div className="bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-900/20 dark:to-teal-900/20 p-5 rounded-2xl border border-emerald-100 dark:border-emerald-900/30 flex flex-col items-center text-center">
                         <span className="text-lg font-bold text-emerald-700 dark:text-emerald-400 mt-2 mb-1.5">{stats.lastActive}</span>
                         <span className="text-xs font-medium text-emerald-800 dark:text-emerald-200 uppercase tracking-wide opacity-70">{t('mahdiyar.profile.last_active')}</span>
                    </div>
                </div>

                <div className="bg-gray-50 dark:bg-gray-900/40 rounded-2xl p-5 border border-gray-100 dark:border-gray-700/50">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-sm font-bold text-gray-700 dark:text-gray-300 flex items-center gap-2">
                            <History size={16} className="text-islamic-dark dark:text-islamic-gold" />
                            {t('mahdiyar.profile.recent_activity')}
                        </h3>
                        {onViewChange && (
                            <button 
                                onClick={handleNewChat}
                                className="flex items-center gap-1.5 px-3 py-1.5 bg-islamic-gold/10 text-islamic-dark dark:text-islamic-gold hover:bg-islamic-gold/20 rounded-lg text-xs font-bold transition-colors"
                            >
                                <Plus size={14} />
                                {t('mahdiyar.profile.new_chat')}
                            </button>
                        )}
                    </div>
                    
                    <div className="space-y-2">
                        {/* Session Items */}
                        {sessions.length > 0 ? (
                            sessions.map((session) => (
                                <div 
                                    key={session.id} 
                                    onClick={() => handleOpenSession(session.id)}
                                    className="group flex items-center justify-between p-3 bg-white dark:bg-gray-800 rounded-xl text-sm border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-md transition-all cursor-pointer hover:border-islamic-light/30"
                                >
                                    <div className="flex items-center gap-3 flex-1 min-w-0">
                                        <MessageSquare size={16} className="text-gray-400 group-hover:text-islamic-light shrink-0 transition-colors" />
                                        <div className="flex-1 min-w-0">
                                            <p className="text-gray-700 dark:text-gray-200 truncate font-medium group-hover:text-islamic-dark dark:group-hover:text-white transition-colors">
                                                {session.title}
                                            </p>
                                            <span className="text-[10px] text-gray-400 flex items-center gap-1 mt-0.5">
                                                {new Date(session.lastUpdated).toLocaleDateString(language === 'fa' ? 'fa-IR' : 'en-US')}
                                            </span>
                                        </div>
                                    </div>
                                    
                                    {/* Navigation & Delete (Justify Between effect) */}
                                    <div className="flex items-center gap-2 pl-2">
                                        <div className={`text-gray-300 dark:text-gray-600 ${dir === 'rtl' ? 'rotate-180' : ''}`}>
                                            <ChevronRight size={16} />
                                        </div>
                                        
                                        <button 
                                            onClick={(e) => handleDeleteSession(e, session.id)}
                                            className={`p-2 rounded-lg transition-all shrink-0 flex items-center gap-1 ${
                                                deleteConfirmId === session.id 
                                                ? 'bg-red-50 text-red-600 dark:bg-red-900/30 dark:text-red-400 w-auto px-2 ring-1 ring-red-200 dark:ring-red-800' 
                                                : 'text-gray-300 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20'
                                            }`}
                                            title={deleteConfirmId === session.id ? t('mahdiyar.settings.confirm_reset') : t('mahdiyar.profile.delete_msg')}
                                        >
                                            {deleteConfirmId === session.id ? (
                                                <AlertCircle size={16} />
                                            ) : (
                                                <Trash2 size={16} />
                                            )}
                                        </button>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="text-center text-gray-400 py-6 text-sm italic bg-white dark:bg-gray-800 rounded-xl border border-dashed border-gray-200 dark:border-gray-700 flex flex-col items-center gap-2">
                                <MessageCircle size={24} className="opacity-50" />
                                <span>{t('mahdiyar.profile.no_history')}</span>
                            </div>
                        )}
                    </div>
                </div>
            </section>

            {/* 5. Data Management */}
            <section className="space-y-4">
                <h2 className="flex items-center gap-2 text-lg font-bold text-gray-800 dark:text-gray-200 border-b dark:border-gray-700 pb-2">
                    <ShieldAlert size={20} className="text-islamic-gold" />
                    {t('mahdiyar.profile.data_privacy')}
                </h2>
                
                <div className="grid md:grid-cols-2 gap-4">
                    {/* Export */}
                    <button 
                        onClick={handleExport}
                        disabled={stats.totalMessages === 0}
                        className="flex flex-col items-center justify-center gap-3 p-6 rounded-2xl border-2 border-dashed border-gray-300 dark:border-gray-600 hover:border-islamic-light hover:bg-islamic-bg/50 dark:hover:bg-gray-700/50 transition-all group disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <div className="p-3 bg-gray-100 dark:bg-gray-800 rounded-full group-hover:scale-110 transition-transform text-gray-600 dark:text-gray-300">
                            <Download size={24} />
                        </div>
                        <div className="text-center">
                            <span className="block font-bold text-gray-700 dark:text-gray-200">{t('mahdiyar.profile.export_chat')}</span>
                            <span className="text-xs text-gray-500 dark:text-gray-400 mt-1">TXT Format</span>
                        </div>
                    </button>

                    {/* Danger Zone */}
                    <div className="bg-red-50 dark:bg-red-900/10 rounded-2xl p-5 border border-red-100 dark:border-red-900/30">
                        <h3 className="text-sm font-bold text-red-700 dark:text-red-400 mb-4 flex items-center gap-2">
                            <ShieldAlert size={16} />
                            {t('mahdiyar.profile.danger_zone')}
                        </h3>
                        <div className="space-y-3">
                            <button 
                                onClick={handleClearHistory}
                                disabled={sessions.length === 0}
                                className={`w-full flex items-center justify-between p-3 rounded-xl text-sm border transition-colors ${
                                    isClearHistoryConfirming 
                                    ? 'bg-red-600 text-white border-red-700 hover:bg-red-700'
                                    : 'bg-white dark:bg-gray-800 text-red-600 dark:text-red-400 border-red-100 dark:border-red-900/30 hover:bg-red-50 dark:hover:bg-red-900/20'
                                }`}
                            >
                                <span className="flex items-center gap-2 font-bold">
                                    <Trash2 size={16} /> 
                                    {isClearHistoryConfirming ? t('mahdiyar.settings.confirm_reset') : t('mahdiyar.actions.clear')}
                                </span>
                            </button>
                            
                            <button 
                                onClick={handleResetAll}
                                className={`w-full flex items-center justify-between p-3 rounded-xl text-sm border transition-colors ${
                                    isResetAllConfirming
                                    ? 'bg-red-600 text-white border-red-700 hover:bg-red-700'
                                    : 'bg-red-100 dark:bg-red-900/40 text-red-700 dark:text-red-300 border-red-200 dark:border-red-800 hover:bg-red-200 dark:hover:bg-red-900/60'
                                }`}
                            >
                                <span className="flex items-center gap-2 font-bold">
                                    <ShieldAlert size={16} /> 
                                    {isResetAllConfirming ? t('mahdiyar.settings.confirm_reset') : t('mahdiyar.profile.delete_all')}
                                </span>
                            </button>
                        </div>
                    </div>
                </div>
            </section>

        </div>
    </div>
  );
};

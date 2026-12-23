
import React, { useState, useRef, useEffect } from 'react';
import { AppView } from '../types';
import { BookOpen, MessageSquare, Info, Languages, Moon, Sun, UserCircle, PanelsTopLeft } from 'lucide-react';
import { useLanguage, type Language } from '../contexts/LanguageContext';
import { useTheme } from '../contexts/ThemeContext';

interface LayoutProps {
  children: React.ReactNode;
  currentView: AppView;
  onViewChange: (view: AppView) => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, currentView, onViewChange }) => {
  const { t, language, setLanguage, dir } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);
  const langMenuRef = useRef<HTMLDivElement>(null);

  const supportedLanguages = [
    { code: 'fa', label: 'فارسی' },
    { code: 'en', label: 'English' },
    { code: 'ar', label: 'العربية' },
    { code: 'tr', label: 'Türkçe' },
    { code: 'de', label: 'Deutsch' },
    { code: 'fr', label: 'Français' },
    { code: 'es', label: 'Español' },
    { code: 'ru', label: 'Русский' },
    { code: 'zh', label: '中文' },
    { code: 'it', label: 'Italiano' },
  ];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (langMenuRef.current && !langMenuRef.current.contains(event.target as Node)) {
        setIsLangMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleLanguageSelect = (langCode: string) => {
    setLanguage(langCode as Language);
    setIsLangMenuOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-islamic-bg dark:bg-gray-900 relative overflow-hidden transition-colors duration-300" dir={dir}>
      {/* Islamic Geometric Pattern Background Overlay */}
      <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] pointer-events-none" 
           style={{ 
               backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%230d4a3b' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
               backgroundSize: '60px 60px' 
           }}>
      </div>

      {/* Header */}
      <header className="bg-islamic-dark text-white shadow-lg z-10 sticky top-0 border-b border-white/10">
        <div className="max-w-4xl mx-auto px-2 sm:px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 sm:gap-3 cursor-pointer" onClick={() => onViewChange('chat')}>
            <div className="hidden min-[380px]:flex w-10 h-10 bg-islamic-gold rounded-full items-center justify-center shadow-md border-2 border-white/20 text-islamic-dark relative overflow-hidden group">
               <div className="absolute inset-0 bg-white/10 scale-0 group-hover:scale-100 transition-transform rounded-full"></div>
               <BookOpen size={20} />
            </div>
            <div>
              <h1 className="whitespace-nowrap font-bold text-base sm:text-xl leading-normal">{t('mahdiyar.app.title')}</h1>
              <span className="hidden sm:block text-xs text-amber-100 font-light">{t('mahdiyar.app.subtitle')}</span>
            </div>
          </div>

          <div className="flex items-center gap-1 md:gap-3">
            <nav className="flex gap-0.5 md:gap-2">
              <button
                onClick={() => onViewChange('preview')}
                className={`p-2 rounded-lg transition-colors flex items-center gap-2 ${
                  currentView === 'preview' ? 'bg-white/10 text-amber-100' : 'hover:bg-white/5'
                }`}
                title={language === 'en' ? 'Safe preview' : 'پیش‌نمایش امن'}
                aria-label={language === 'en' ? 'Safe preview' : 'پیش‌نمایش امن'}
              >
                <PanelsTopLeft size={18} />
                <span className="hidden sm:inline text-sm">{language === 'en' ? 'Preview' : 'پیش‌نمایش'}</span>
              </button>
              <button
                onClick={() => onViewChange('chat')}
                className={`p-2 rounded-lg transition-colors flex items-center gap-2 ${
                  currentView === 'chat' ? 'bg-white/10 text-amber-100' : 'hover:bg-white/5'
                }`}
                title={t('mahdiyar.nav.chat')}
                aria-label={t('mahdiyar.nav.chat')}
              >
                <MessageSquare size={18} />
                <span className="hidden sm:inline text-sm">{t('mahdiyar.nav.chat')}</span>
              </button>
              <button
                onClick={() => onViewChange('profile')}
                className={`p-2 rounded-lg transition-colors flex items-center gap-2 ${
                  currentView === 'profile' ? 'bg-white/10 text-amber-100' : 'hover:bg-white/5'
                }`}
                title={t('mahdiyar.nav.profile')}
                aria-label={t('mahdiyar.nav.profile')}
              >
                <UserCircle size={18} />
                <span className="hidden sm:inline text-sm">{t('mahdiyar.nav.profile')}</span>
              </button>
              <button
                onClick={() => onViewChange('proposal')}
                className={`p-2 rounded-lg transition-colors flex items-center gap-2 ${
                  currentView === 'proposal' ? 'bg-white/10 text-amber-100' : 'hover:bg-white/5'
                }`}
                title={t('mahdiyar.nav.proposal')}
                aria-label={t('mahdiyar.nav.proposal')}
              >
                <Info size={18} />
                <span className="hidden sm:inline text-sm">{t('mahdiyar.nav.proposal')}</span>
              </button>
            </nav>

            {/* Theme Toggle */}
            <button
                onClick={toggleTheme}
                className="p-2 rounded-lg hover:bg-white/10 transition-colors text-islamic-gold"
                title="Toggle Dark Mode"
            >
                {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
            </button>

            {/* Language Selector */}
            <div className="relative" ref={langMenuRef}>
               <button 
                 onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
                 className="p-2 rounded-lg hover:bg-white/10 flex items-center gap-1 text-xs md:text-sm transition-colors"
               >
                 <Languages size={18} />
                 <span className="uppercase">{language}</span>
               </button>
               
               {isLangMenuOpen && (
                 <div className={`absolute top-full ${dir === 'rtl' ? 'left-0' : 'right-0'} mt-1 w-32 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 rounded-lg shadow-xl border border-gray-100 dark:border-gray-700 max-h-64 overflow-y-auto z-50 animate-in fade-in zoom-in-95 duration-200`}>
                    {supportedLanguages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => handleLanguageSelect(lang.code)}
                        className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors ${language === lang.code ? 'text-islamic-dark dark:text-islamic-gold font-bold bg-gray-50 dark:bg-gray-700' : ''}`}
                      >
                        {lang.label}
                      </button>
                    ))}
                 </div>
               )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-4xl w-full mx-auto p-4 md:p-6 z-0 relative">
        <nav className="flex flex-wrap gap-3 mb-4 text-sm" aria-label={language === 'en' ? 'MahdiArts navigation' : 'مسیرهای مهدی‌آرتس'}>
          <a className="text-islamic-dark dark:text-islamic-gold underline underline-offset-4" href={language === 'en' ? '/en/products/' : '/products/'}>
            {language === 'en' ? 'All products' : 'همهٔ محصولات'}
          </a>
          <a className="text-islamic-dark dark:text-islamic-gold underline underline-offset-4" href={language === 'en' ? '/en/products/mahdi-yar/' : '/products/mahdi-yar/'}>
            {language === 'en' ? 'Local project brief' : 'شرح پروژهٔ محلی'}
          </a>
        </nav>
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-white dark:bg-gray-800 border-t dark:border-gray-700 py-4 text-center text-gray-500 dark:text-gray-400 text-sm transition-colors" dir="ltr">
        <p>
          © {new Date().getFullYear()} {t('mahdiyar.footer.rights')} <a href="https://mahdiarts.ir" target="_blank" rel="noopener noreferrer" className="font-bold text-islamic-dark dark:text-islamic-gold hover:underline">MahdiArts.ir</a> - {t('mahdiyar.footer.developed_by')}
        </p>
      </footer>
    </div>
  );
};

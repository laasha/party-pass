import React, { useState } from 'react';
import { Globe } from 'lucide-react';
import { useI18nStore, SupportedLanguage } from '../store/useI18nStore';

export const LanguageSwitcher: React.FC = () => {
  const { lang, setLanguage } = useI18nStore();
  const [isOpen, setIsOpen] = useState(false);

  const LANGUAGES: { code: SupportedLanguage; label: string; flag: string }[] = [
    { code: 'ka', label: 'ქართული', flag: '🇬🇪' },
    { code: 'en', label: 'English', flag: '🇺🇸' },
    { code: 'es', label: 'Español', flag: '🇪🇸' },
    { code: 'de', label: 'Deutsch', flag: '🇩🇪' }
  ];

  return (
    <div className="relative inline-block text-left">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="px-2.5 py-1.5 rounded-xl bg-slate-800/90 hover:bg-slate-700 text-slate-200 border border-slate-700 transition flex items-center gap-1.5 text-xs font-extrabold cursor-pointer"
        title="Change Language"
      >
        <Globe className="w-3.5 h-3.5 text-amber-400" />
        <span>{LANGUAGES.find(l => l.code === lang)?.flag}</span>
        <span className="uppercase text-[10px] font-mono">{lang}</span>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-36 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl py-1 z-50 overflow-hidden">
          {LANGUAGES.map((l) => (
            <button
              key={l.code}
              onClick={() => {
                setLanguage(l.code);
                setIsOpen(false);
              }}
              className={`w-full px-3 py-2 text-left text-xs font-bold flex items-center gap-2 transition cursor-pointer ${
                lang === l.code ? 'bg-purple-900/60 text-amber-300' : 'text-slate-300 hover:bg-slate-800'
              }`}
            >
              <span>{l.flag}</span>
              <span>{l.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

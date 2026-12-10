import React from 'react';
import { Smartphone, Sparkles, ShieldCheck, Flame } from 'lucide-react';
import { useI18nStore } from '../store/useI18nStore';

export const LandingHeroSection: React.FC = () => {
  const { t } = useI18nStore();

  return (
    <div className="relative w-full overflow-hidden rounded-2xl sm:rounded-3xl bg-gradient-to-b from-purple-900/30 via-slate-900/60 to-slate-950/80 border border-purple-500/20 p-3 sm:p-5 mb-2 sm:mb-4 shadow-xl backdrop-blur-xl">
      {/* Subtle top glow line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-amber-400/50 to-transparent" />
      
      <div className="max-w-3xl mx-auto text-center space-y-1.5 sm:space-y-2.5 relative z-10">
        
        {/* Badge */}
        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 sm:px-3.5 sm:py-1 rounded-full bg-gradient-to-r from-amber-500/20 via-rose-500/20 to-purple-500/20 border border-amber-400/30 text-amber-300 text-[10px] sm:text-xs font-black tracking-wide shadow-md backdrop-blur-md">
          <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-amber-400" />
          <span>{t.heroBadge}</span>
        </div>

        {/* Title */}
        <h1 className="text-xl sm:text-3xl font-black tracking-tight leading-tight bg-gradient-to-r from-amber-200 via-rose-300 to-purple-300 bg-clip-text text-transparent drop-shadow-sm">
          {t.catalogTitle}
        </h1>

        {/* Subtitle */}
        <p className="hidden sm:block text-xs sm:text-sm text-slate-300 max-w-xl mx-auto leading-relaxed font-medium">
          {t.catalogSubtitle}
        </p>

        {/* Features Pills */}
        <div className="hidden sm:flex flex-wrap items-center justify-center gap-2.5 pt-2 text-xs font-bold text-slate-200">
          <span className="px-3.5 py-1.5 rounded-2xl bg-slate-900/80 border border-purple-500/30 flex items-center gap-2 shadow-md backdrop-blur-md">
            <Smartphone className="w-4 h-4 text-purple-400" />
            <span>{t.heroPillPhone}</span>
          </span>
          <span className="px-3.5 py-1.5 rounded-2xl bg-slate-900/80 border border-emerald-500/30 flex items-center gap-2 shadow-md backdrop-blur-md">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>{t.heroPillOffline}</span>
          </span>
          <span className="px-3.5 py-1.5 rounded-2xl bg-slate-900/80 border border-rose-500/30 flex items-center gap-2 shadow-md backdrop-blur-md">
            <Flame className="w-4 h-4 text-rose-400" />
            <span>{t.heroPillSpicy}</span>
          </span>
        </div>

      </div>
    </div>
  );
};

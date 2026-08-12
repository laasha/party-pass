import React from 'react';
import { Smartphone, Sparkles, ShieldCheck, Flame, Zap } from 'lucide-react';

export const LandingHeroSection: React.FC = () => {
  return (
    <div className="relative w-full overflow-hidden rounded-3xl bg-gradient-to-b from-purple-900/30 via-slate-900/60 to-slate-950/80 border border-purple-500/20 p-6 sm:p-8 mb-8 shadow-2xl backdrop-blur-xl">
      {/* Subtle top glow line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-amber-400/50 to-transparent" />
      
      <div className="max-w-3xl mx-auto text-center space-y-4 relative z-10">
        
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-amber-500/20 via-rose-500/20 to-purple-500/20 border border-amber-400/30 text-amber-300 text-xs font-black tracking-wide shadow-lg backdrop-blur-md animate-pulse">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>SUFRA (სუფრა) — #1 წვეულების აპლიკაცია საქართველოში 🍷🥳</span>
        </div>

        {/* Title */}
        <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight bg-gradient-to-r from-amber-200 via-rose-300 to-purple-300 bg-clip-text text-transparent drop-shadow-sm">
          SUFRA — სასუფრო & წვეულების თამაშები
        </h1>

        {/* Subtitle */}
        <p className="text-xs sm:text-base text-slate-300 max-w-xl mx-auto leading-relaxed font-medium">
          ითამაშეთ იმპოსტერი, ალიასი, ქამელეონი, სიმართლე თუ მოქმედება და ბომბი მეგობრებთან ერთად — მარტივად და მხიარულად!
        </p>

        {/* Features Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2 text-xs font-bold text-slate-200">
          <span className="px-3.5 py-1.5 rounded-2xl bg-slate-900/80 border border-purple-500/30 flex items-center gap-2 shadow-md backdrop-blur-md">
            <Smartphone className="w-4 h-4 text-purple-400" />
            <span>1 ტელეფონი ჯგუფისთვის</span>
          </span>
          <span className="px-3.5 py-1.5 rounded-2xl bg-slate-900/80 border border-emerald-500/30 flex items-center gap-2 shadow-md backdrop-blur-md">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>100% ოფლაინ რეჟიმი</span>
          </span>
          <span className="px-3.5 py-1.5 rounded-2xl bg-slate-900/80 border border-rose-500/30 flex items-center gap-2 shadow-md backdrop-blur-md">
            <Flame className="w-4 h-4 text-rose-400" />
            <span>18+ Spicy რეჟიმები</span>
          </span>
        </div>

      </div>
    </div>
  );
};


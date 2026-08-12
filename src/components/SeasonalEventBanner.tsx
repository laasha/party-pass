import React from 'react';
import { Calendar, Sparkles, Gift } from 'lucide-react';

export const SeasonalEventBanner: React.FC = () => {
  return (
    <div className="w-full bg-gradient-to-r from-amber-950/80 via-purple-900/60 to-rose-950/80 border border-amber-500/30 rounded-2xl p-3.5 mb-6 text-white flex items-center justify-between shadow-lg">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-300">
          <Gift className="w-5 h-5 animate-bounce" />
        </div>
        <div>
          <span className="text-[10px] font-black uppercase tracking-widest text-amber-400 flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-amber-300" />
            <span>სეზონური ექსკლუზივი</span>
          </span>
          <h4 className="text-sm font-extrabold text-white">🍇 რთველისა & სუფრის სპეც-პაკეტი</h4>
        </div>
      </div>

      <span className="px-2.5 py-1 rounded-lg bg-amber-500 text-slate-950 text-[10px] font-black uppercase tracking-wide shadow-sm">
        აქტიურია 🔥
      </span>
    </div>
  );
};

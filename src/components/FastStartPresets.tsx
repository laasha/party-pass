import React from 'react';
import { Zap, Shuffle, Sparkles } from 'lucide-react';
import { useGameStore } from '../store/useGameStore';
import { hapticSuccess } from '../utils/haptics';

const GEORGIAN_NAMES_POOL = [
  'გიორგი', 'ნიკა', 'ანა', 'მარიამი', 'დათო', 'ლუკა', 'სალომე', 'ირაკლი',
  'ნინო', 'სანდრო', 'თაკო', 'ლაშა', 'ქეთი', 'ვაკო', 'ლიკა', 'ბექა',
  'ელენე', 'საბა', 'ნატა', 'გუგა', 'მარი', 'ოთო', 'თეკლა', 'თორნიკე'
];

export const FastStartPresets: React.FC = () => {
  const { addMultiplePlayers, clearAllPlayers } = useGameStore();

  const PRESETS = [
    { label: '👥 3 კაცი', count: 3 },
    { label: '⚡ 4 კაცი', count: 4 },
    { label: '🍷 6 კაცი', count: 6 },
    { label: '🔥 8 კაცი', count: 8 },
    { label: '🎉 10 კაცი', count: 10 }
  ];

  const handleApplyPreset = (count: number) => {
    hapticSuccess();
    clearAllPlayers();
    const shuffled = [...GEORGIAN_NAMES_POOL].sort(() => 0.5 - Math.random());
    const selected = shuffled.slice(0, count);
    addMultiplePlayers(selected);
  };

  const handleRandomize = () => {
    hapticSuccess();
    clearAllPlayers();
    const randomCount = Math.floor(Math.random() * 4) + 4; // 4 to 7
    const shuffled = [...GEORGIAN_NAMES_POOL].sort(() => 0.5 - Math.random());
    addMultiplePlayers(shuffled.slice(0, randomCount));
  };

  return (
    <div className="bg-slate-900/90 border border-purple-500/30 rounded-2xl p-3 mb-4 shadow-md backdrop-blur-md">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-1.5">
          <Zap className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
          <span className="text-[10px] font-black uppercase tracking-widest text-amber-400">
            სწრაფი დაწყება (1-Click Presets)
          </span>
        </div>
        <button
          type="button"
          onClick={handleRandomize}
          className="text-[10px] text-purple-300 hover:text-purple-200 font-extrabold flex items-center gap-1 bg-purple-950/60 px-2 py-0.5 rounded-lg border border-purple-500/30 active:scale-95 cursor-pointer"
        >
          <Shuffle className="w-2.5 h-2.5" /> შემთხვევითი სასტავი
        </button>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {PRESETS.map((preset, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => handleApplyPreset(preset.count)}
            className="px-3 py-1.5 rounded-xl bg-slate-800/90 hover:bg-slate-700 text-slate-200 font-bold text-xs border border-slate-700 hover:border-purple-500/50 transition active:scale-95 cursor-pointer flex items-center gap-1"
          >
            {preset.label}
          </button>
        ))}
      </div>
    </div>
  );
};

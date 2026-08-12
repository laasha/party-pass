import React from 'react';
import { Zap, Users, RefreshCw } from 'lucide-react';
import { useGameStore } from '../store/useGameStore';
import { hapticSuccess } from '../utils/haptics';

export const FastStartPresets: React.FC = () => {
  const { addMultiplePlayers, clearAllPlayers, players } = useGameStore();

  const PRESETS = [
    { label: '⚡ 4 მოთამაშე', names: ['გიორგი', 'ნიკა', 'ანა', 'მარიამი'] },
    { label: '🍷 6 მოთამაშე', names: ['გიორგი', 'ნიკა', 'ანა', 'მარიამი', 'დათო', 'ლუკა'] },
    { label: '🔥 8 მოთამაშე', names: ['გიორგი', 'ნიკა', 'ანა', 'მარიამი', 'დათო', 'ლუკა', 'სალომე', 'ირაკლი'] }
  ];

  const handleApplyPreset = (names: string[]) => {
    hapticSuccess();
    clearAllPlayers();
    addMultiplePlayers(names);
  };

  return (
    <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-3 mb-4">
      <div className="flex items-center gap-1.5 mb-2">
        <Zap className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
        <span className="text-[10px] font-black uppercase tracking-widest text-amber-400">
          სწრაფი დაწყება (1-Click Presets)
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        {PRESETS.map((preset, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => handleApplyPreset(preset.names)}
            className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs border border-slate-700 transition active:scale-95 cursor-pointer flex items-center gap-1"
          >
            {preset.label}
          </button>
        ))}
      </div>
    </div>
  );
};

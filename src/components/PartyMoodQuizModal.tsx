import React, { useState } from 'react';
import { X, Sparkles, Brain, Flame, Beer, Compass, CheckCircle2 } from 'lucide-react';
import { useGameStore } from '../store/useGameStore';
import { GameType } from '../types';

interface PartyMoodQuizModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PartyMoodQuizModal: React.FC<PartyMoodQuizModalProps> = ({ isOpen, onClose }) => {
  const { selectGameMode } = useGameStore();
  const [selectedMood, setSelectedMood] = useState<GameType | null>(null);

  if (!isOpen) return null;

  const handleSelect = (gameType: GameType) => {
    setSelectedMood(gameType);
    setTimeout(() => {
      selectGameMode(gameType);
      onClose();
    }, 400);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-slate-900 border border-purple-500/30 rounded-3xl p-6 max-w-md w-full shadow-2xl text-white relative space-y-4">
        
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="text-center space-y-1">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-950/80 border border-purple-500/40 text-purple-300 text-xs font-extrabold">
            <Compass className="w-4 h-4 text-purple-400" />
            <span>SUFRA განწყობის ასისტენტი 🔮</span>
          </div>
          <h3 className="text-xl font-extrabold text-white pt-2">როგორი განწყობაა სუფრასთან?</h3>
          <p className="text-xs text-slate-300">
            აირჩიეთ მიმდინარე ატმოსფერო და SUFRA მყისიერად შეგირჩევთ იდეალურ თამაშს!
          </p>
        </div>

        {/* Mood Options */}
        <div className="grid gap-3 pt-2">

          {/* Mind Games */}
          <button
            onClick={() => handleSelect('IMPOSTER')}
            className={`p-4 rounded-2xl border transition text-left flex items-center justify-between cursor-pointer ${
              selectedMood === 'IMPOSTER'
                ? 'bg-purple-600/30 border-purple-400'
                : 'bg-slate-800/80 border-slate-700 hover:bg-slate-800 hover:border-purple-500/50'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-purple-600/20 flex items-center justify-center text-purple-400">
                <Brain className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-extrabold text-sm text-white">🕵️‍♂️ დეტექტივი & აზროვნება</h4>
                <p className="text-[11px] text-slate-400">ეჭვები, ბლეფი და შპიონის მხილება (იმპოსტერი)</p>
              </div>
            </div>
            {selectedMood === 'IMPOSTER' && <CheckCircle2 className="w-5 h-5 text-purple-400" />}
          </button>

          {/* Wild / Spicy */}
          <button
            onClick={() => handleSelect('TRUTH_OR_DARE')}
            className={`p-4 rounded-2xl border transition text-left flex items-center justify-between cursor-pointer ${
              selectedMood === 'TRUTH_OR_DARE'
                ? 'bg-rose-600/30 border-rose-400'
                : 'bg-slate-800/80 border-slate-700 hover:bg-slate-800 hover:border-rose-500/50'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-rose-600/20 flex items-center justify-center text-rose-400">
                <Flame className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-extrabold text-sm text-white">🔥 ცხელი & მხიარული</h4>
                <p className="text-[11px] text-slate-400">სიმართლე, გაბედული დავალებები (Spicy 18+)</p>
              </div>
            </div>
            {selectedMood === 'TRUTH_OR_DARE' && <CheckCircle2 className="w-5 h-5 text-rose-400" />}
          </button>

          {/* Fast / Team */}
          <button
            onClick={() => handleSelect('ALIAS')}
            className={`p-4 rounded-2xl border transition text-left flex items-center justify-between cursor-pointer ${
              selectedMood === 'ALIAS'
                ? 'bg-amber-600/30 border-amber-400'
                : 'bg-slate-800/80 border-slate-700 hover:bg-slate-800 hover:border-amber-500/50'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-600/20 flex items-center justify-center text-amber-400">
                <Beer className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-extrabold text-sm text-white">⚡ სწრაფი & გუნდური აზარტი</h4>
                <p className="text-[11px] text-slate-400">სიტყვების ახსნა დროზე (ალიასი / ბომბი)</p>
              </div>
            </div>
            {selectedMood === 'ALIAS' && <CheckCircle2 className="w-5 h-5 text-amber-400" />}
          </button>

        </div>

      </div>
    </div>
  );
};

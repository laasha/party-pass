import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Dices, Play, Sparkles, X, ShieldAlert, MessageSquareQuote, Grid2x2, Flame, Wine, Target, Bomb, Lock } from 'lucide-react';
import { useGameStore } from '../store/useGameStore';
import { GameType } from '../types';
import { useSoundEffects } from '../hooks/useSoundEffects';

interface PartyRouletteModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ROULETTE_GAMES: { type: GameType; title: string; icon: React.ReactNode; color: string }[] = [
  { type: 'IMPOSTER', title: 'იმპოსტერი', icon: <ShieldAlert className="w-10 h-10 text-white mx-auto" />, color: 'from-red-600 to-rose-600' },
  { type: 'ALIAS', title: 'ალიასი', icon: <MessageSquareQuote className="w-10 h-10 text-white mx-auto" />, color: 'from-amber-500 to-orange-500' },
  { type: 'CHAMELEON', title: 'ქამელეონი', icon: <Grid2x2 className="w-10 h-10 text-white mx-auto" />, color: 'from-emerald-500 to-teal-500' },
  { type: 'TRUTH_OR_DARE', title: 'სიმართლე თუ მოქმედება', icon: <Flame className="w-10 h-10 text-white mx-auto" />, color: 'from-pink-600 to-purple-600' },
  { type: 'NEVER_HAVE_I_EVER', title: 'მე არასოდეს...', icon: <Wine className="w-10 h-10 text-white mx-auto" />, color: 'from-pink-500 to-amber-500' },
  { type: 'MOST_LIKELY_TO', title: 'ყველაზე მეტად ვინ...?', icon: <Target className="w-10 h-10 text-white mx-auto" />, color: 'from-amber-500 to-red-500' },
  { type: 'BOMB', title: 'ბომბი', icon: <Bomb className="w-10 h-10 text-white mx-auto" />, color: 'from-red-600 to-amber-500' },
  { type: 'SECRET_MISSION', title: 'საიდუმლო მისია', icon: <Lock className="w-10 h-10 text-white mx-auto" />, color: 'from-purple-600 to-blue-600' },
];

export const PartyRouletteModal: React.FC<PartyRouletteModalProps> = ({ isOpen, onClose }) => {
  const { selectGameMode } = useGameStore();
  const { playFlip, playWin, vibrate } = useSoundEffects();
  const [spinning, setSpinning] = useState(false);
  const [selectedGame, setSelectedGame] = useState<typeof ROULETTE_GAMES[0] | null>(null);

  if (!isOpen) return null;

  const handleSpin = () => {
    setSpinning(true);
    setSelectedGame(null);
    vibrate([50, 50, 100]);

    let count = 0;
    const interval = setInterval(() => {
      const randomIdx = Math.floor(Math.random() * ROULETTE_GAMES.length);
      setSelectedGame(ROULETTE_GAMES[randomIdx]);
      playFlip();
      count++;

      if (count >= 15) {
        clearInterval(interval);
        setSpinning(false);
        playWin();
        vibrate([100, 50, 150]);
      }
    }, 120);
  };

  const handleLaunch = () => {
    if (!selectedGame) return;
    selectGameMode(selectedGame.type);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-6 text-center text-white relative shadow-2xl overflow-hidden">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-xl bg-slate-800/80"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Title */}
        <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-tr from-amber-500 via-orange-500 to-red-500 flex items-center justify-center shadow-lg text-3xl mb-3">
          🎲
        </div>
        <h2 className="text-2xl font-black bg-gradient-to-r from-amber-300 via-orange-200 to-red-400 bg-clip-text text-transparent">
          წვეულების რულეტკა 🎲
        </h2>
        <p className="text-xs text-slate-400 mt-1 mb-6">
          არ იცით რა ითამაშოთ? დაატრიალეთ რულეტკა და ენდეთ ბედისწერას!
        </p>

        {/* Roulette Wheel Display */}
        <div className="my-6 min-h-[160px] flex flex-col items-center justify-center">
          <AnimatePresence mode="wait">
            {selectedGame ? (
              <motion.div
                key={selectedGame.type + (spinning ? 'spin' : 'static')}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                className={`p-6 rounded-3xl bg-gradient-to-br ${selectedGame.color} border border-white/20 shadow-2xl text-center w-full max-w-xs`}
              >
                <div className="text-5xl mb-2">{selectedGame.icon}</div>
                <h3 className="text-xl font-black text-white">{selectedGame.title}</h3>
              </motion.div>
            ) : (
              <div className="p-8 rounded-3xl border-2 border-dashed border-slate-700 text-slate-500 text-center w-full max-w-xs">
                <Dices className="w-12 h-12 mx-auto mb-2 opacity-50" />
                <span className="text-xs font-extrabold">დააჭირეთ დატრიალებას!</span>
              </div>
            )}
          </AnimatePresence>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <button
            onClick={handleSpin}
            disabled={spinning}
            className="w-full py-4 bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 hover:from-amber-400 hover:to-red-400 text-slate-950 font-black rounded-2xl shadow-lg shadow-amber-900/40 flex items-center justify-center gap-2 text-base transition active:scale-95 cursor-pointer"
          >
            <Dices className={`w-5 h-5 ${spinning ? 'animate-spin' : ''}`} />
            <span>{spinning ? 'ტრიალებს...' : 'რულეტკის დატრიალება 🎲'}</span>
          </button>

          {selectedGame && !spinning && (
            <button
              onClick={handleLaunch}
              className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold rounded-2xl shadow-lg shadow-emerald-900/30 flex items-center justify-center gap-2 text-sm transition active:scale-95 cursor-pointer"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>თამაშის დაწყება!</span>
            </button>
          )}
        </div>

      </div>
    </div>
  );
};

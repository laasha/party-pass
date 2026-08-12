import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Target, ArrowRight, RotateCcw, Home, Clock } from 'lucide-react';
import { MOST_LIKELY_TO_PROMPTS, MostLikelyToPrompt } from '../data/mostLikelyToPrompts';
import { useGameStore } from '../store/useGameStore';
import { useSoundEffects } from '../hooks/useSoundEffects';
import { GameIcon } from './GameIcons';

export const MostLikelyToView: React.FC = () => {
  const { resetToCatalog } = useGameStore();
  const { playFlip, playTick, playGong, vibrate } = useSoundEffects();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [countdown, setCountdown] = useState<number | null>(null);

  const currentPrompt: MostLikelyToPrompt = MOST_LIKELY_TO_PROMPTS[currentIndex % MOST_LIKELY_TO_PROMPTS.length];

  const handleNext = () => {
    playFlip();
    vibrate(30);
    setCountdown(null);
    setCurrentIndex((prev) => prev + 1);
  };

  const startCountdown = () => {
    setCountdown(3);
    playTick();

    const timer1 = setTimeout(() => {
      setCountdown(2);
      playTick();
    }, 1000);

    const timer2 = setTimeout(() => {
      setCountdown(1);
      playTick();
    }, 2000);

    const timer3 = setTimeout(() => {
      setCountdown(0);
      playGong();
      vibrate([100, 50, 100]);
    }, 3000);
  };

  return (
    <div className="w-full max-w-md mx-auto p-4 text-white text-center flex flex-col justify-between min-h-[80vh]">
      
      {/* Header */}
      <div>
        <div className="w-16 h-16 mx-auto rounded-3xl bg-slate-950/80 border border-orange-500/50 flex items-center justify-center shadow-xl shadow-orange-900/50 mb-2">
          <GameIcon gameType="MOST_LIKELY_TO" size="md" />
        </div>
        <h2 className="text-2xl font-black bg-gradient-to-r from-amber-300 via-orange-200 to-red-400 bg-clip-text text-transparent">
          ყველაზე მეტად ვინ...? 🎯
        </h2>
        <p className="text-xs text-slate-400 mt-1">
          წაიკითხეთ კითხვა, დაითვალეთ 3-2-1 და ერთდროულად გაიშვირეთ თითი!
        </p>
      </div>

      {/* Card */}
      <div className="my-auto py-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPrompt.id + currentIndex}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.2 }}
            className="w-full bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 border-2 border-amber-500/40 rounded-3xl p-6 sm:p-8 flex flex-col items-center justify-between min-h-[300px] shadow-2xl relative overflow-hidden"
          >
            {/* Top Badge */}
            <span className="px-3.5 py-1 rounded-full text-[10px] font-black tracking-widest uppercase border bg-amber-950/60 border-amber-800 text-amber-300">
              👉 თითის გაშვერა
            </span>

            {/* Main Prompt Text */}
            <h1 className="text-2xl sm:text-3xl font-black text-white leading-snug my-6 tracking-tight">
              "{currentPrompt.text}"
            </h1>

            {/* Countdown Display or Trigger */}
            {countdown === null ? (
              <button
                id="start-most-likely-countdown-btn"
                onClick={startCountdown}
                className="px-4 py-2 bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer"
              >
                <Clock className="w-4 h-4" />
                <span>3-2-1 ათვლის დაწყება</span>
              </button>
            ) : (
              <div className="text-3xl font-black text-amber-400 font-mono animate-bounce">
                {countdown > 0 ? `${countdown}...` : '👉 გაიშვირეთ თითი!'}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Actions */}
      <div className="space-y-3">
        <button
          id="next-most-likely-btn"
          onClick={handleNext}
          className="w-full py-4 bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 hover:from-amber-400 hover:to-red-400 text-slate-950 font-black rounded-2xl shadow-lg shadow-amber-900/40 flex items-center justify-center gap-2 text-base transition active:scale-95 cursor-pointer"
        >
          <span>შემდეგი კითხვა</span>
          <ArrowRight className="w-5 h-5" />
        </button>

        <button
          id="most-likely-home-btn"
          onClick={resetToCatalog}
          className="py-3 px-6 bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white text-xs font-bold rounded-2xl border border-slate-800 transition mx-auto flex items-center gap-1.5 cursor-pointer"
        >
          <Home className="w-4 h-4" />
          <span>კატალოგი</span>
        </button>
      </div>

    </div>
  );
};

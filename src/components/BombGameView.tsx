import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Home, Flame, ArrowRight } from 'lucide-react';
import { BOMB_CATEGORIES, BombCategory } from '../data/bombCategories';
import { EN_BOMB_CATEGORIES } from '../data/englishDecks';
import { useGameStore } from '../store/useGameStore';
import { useI18nStore } from '../store/useI18nStore';
import { useSoundEffects } from '../hooks/useSoundEffects';
import { GameIcon } from './GameIcons';
import { buildSmartDeck, markDeckItemSeen } from '../utils/smartDeck';

const BOMB_MODIFIERS = [
  null,
  '🔄 უკუღმა წრე! (მიმართულება შეიცვალა)',
  null,
  '⚡ 2 სიტყვა ზედიზედ!',
  null,
  '🔥 ორმაგი ჯარიმა აფეთქებისას!'
];

export const BombGameView: React.FC = () => {
  const { syncLiveState, resetToCatalog } = useGameStore();
  const { lang } = useI18nStore();
  const { playTick, playWrong, vibrate } = useSoundEffects();
  const [deck, setDeck] = useState<BombCategory[]>(() => {
    const source = lang === 'ka' ? BOMB_CATEGORIES : EN_BOMB_CATEGORIES;
    return buildSmartDeck(`bomb_${lang}`, source, (c) => c.id);
  });
  const [currentCategoryIdx, setCurrentCategoryIdx] = useState(0);

  useEffect(() => {
    const source = lang === 'ka' ? BOMB_CATEGORIES : EN_BOMB_CATEGORIES;
    setDeck(buildSmartDeck(`bomb_${lang}`, source, (c) => c.id));
    setCurrentCategoryIdx(0);
  }, [lang]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [exploded, setExploded] = useState(false);
  const [timeLeft, setTimeLeft] = useState<number | null>(null);

  const category: BombCategory = deck[currentCategoryIdx % (deck.length || 1)] || BOMB_CATEGORIES[0];

  useEffect(() => {
    if (category?.id) {
      markDeckItemSeen('bomb', category.id);
    }
  }, [category?.id]);
  const modifier = BOMB_MODIFIERS[currentCategoryIdx % BOMB_MODIFIERS.length];
  const isDangerZone = isPlaying && timeLeft !== null && timeLeft <= 7;

  const handleStartBomb = () => {
    // Random timer between 15 and 35 seconds
    const randomDuration = Math.floor(Math.random() * 20) + 15;
    setTimeLeft(randomDuration);
    setIsPlaying(true);
    setExploded(false);
    syncLiveState({ phase: 'BOMB_ACTIVE', category: category.name });
  };

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isPlaying && timeLeft !== null && timeLeft > 0) {
      const tickMs = timeLeft <= 7 ? 500 : 1000;
      interval = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev === null) return null;
          playTick();
          if (prev <= 7) vibrate(25);
          if (prev <= 1) {
            setIsPlaying(false);
            setExploded(true);
            playWrong();
            vibrate([200, 100, 300]);
            syncLiveState({ phase: 'BOMB_EXPLODED', category: category.name });
            return 0;
          }
          return prev - 1;
        });
      }, tickMs);
    }
    return () => clearInterval(interval);
  }, [isPlaying, timeLeft, playTick, playWrong, vibrate, category.name, syncLiveState]);

  const handleNextCategory = () => {
    setIsPlaying(false);
    setExploded(false);
    setTimeLeft(null);
    setCurrentCategoryIdx((prev) => prev + 1);
  };

  return (
    <div className="w-full max-w-md mx-auto p-4 text-white text-center flex flex-col justify-between min-h-[80vh]">
      
      {/* Header */}
      <div>
        <div className="w-16 h-16 mx-auto rounded-3xl bg-slate-950/80 border border-red-500/50 flex items-center justify-center shadow-xl shadow-red-900/50 mb-2">
          <GameIcon gameType="BOMB" size="md" />
        </div>
        <h2 className="text-2xl font-black bg-gradient-to-r from-red-400 via-orange-300 to-amber-300 bg-clip-text text-transparent">
          ბომბი (Pass The Bomb) 💣
        </h2>
        <p className="text-xs text-slate-400 mt-1">
          თქვით სიტყვა კატეგორიიდან და სწრაფად გადაეცით ტელეფონი! ვის ხელშიც აფეთქდება, ის აგებს!
        </p>
      </div>

      {/* Main Bomb Card */}
      <div className="my-auto py-6">
        <div className={`w-full border-2 rounded-3xl p-6 flex flex-col items-center justify-between min-h-[300px] shadow-2xl relative overflow-hidden transition-all ${
          exploded
            ? 'bg-gradient-to-b from-red-950 via-red-900 to-slate-950 border-red-500 animate-pulse scale-105'
            : isPlaying
            ? 'bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 border-orange-500/60'
            : 'bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 border-slate-800'
        }`}>
          {/* Category Badge */}
          <div className="text-center space-y-1.5">
            <span className="px-3.5 py-1 rounded-full text-[11px] font-black tracking-widest uppercase border bg-red-950/60 border-red-800 text-red-300 shadow-md">
              {category.icon} {category.name}
            </span>
            {category.ruleHint && (
              <p className="text-[11px] font-semibold text-amber-300/90 italic bg-amber-950/30 border border-amber-500/20 px-3 py-1 rounded-xl">
                💡 {category.ruleHint}
              </p>
            )}
            {modifier && (
              <div className="inline-flex items-center gap-1 text-[11px] font-black text-rose-200 bg-rose-600/30 border border-rose-500/50 px-3 py-1 rounded-xl animate-pulse">
                <Flame className="w-3.5 h-3.5 text-rose-400" />
                <span>{modifier}</span>
              </div>
            )}
          </div>

          {/* Bomb Visual & Status */}
          <div className="my-6">
            {exploded ? (
              <motion.div
                initial={{ scale: 0.5, rotate: -10 }}
                animate={{ scale: 1.3, rotate: 0 }}
                className="space-y-2"
              >
                <div className="text-7xl">💥</div>
                <h2 className="text-3xl font-black text-red-400 tracking-tight">
                  ბომბი აფეთქდა! 💥
                </h2>
                <p className="text-xs font-bold text-amber-300">
                  ვის ხელშიც ტელეფონია, სვამს შოტს! 🍻
                </p>
              </motion.div>
            ) : isPlaying ? (
              <div className="space-y-3">
                <div className={`text-6xl ${isDangerZone ? 'animate-ping' : 'animate-bounce'}`}>💣</div>
                <p className={`text-lg font-black tracking-wide animate-pulse ${isDangerZone ? 'text-red-400' : 'text-amber-400'}`}>
                  {isDangerZone ? '🔥 მალე აფეთქდება!! გადაეცი!' : 'ბომბი წიკწიკებს... გადაეცით ტელეფონი! ⏱️'}
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="text-5xl opacity-80">💣</div>
                <p className="text-sm font-extrabold text-slate-300">
                  მზად ხართ? დააჭირეთ დაწყებას!
                </p>
              </div>
            )}
          </div>

          {/* Action Trigger */}
          {!isPlaying && !exploded && (
            <button
              id="start-bomb-btn"
              onClick={handleStartBomb}
              className="py-3 px-6 bg-gradient-to-r from-red-600 via-orange-500 to-amber-500 text-white font-extrabold rounded-2xl shadow-lg transition active:scale-95 cursor-pointer"
            >
              <span>💣 ბომბის გააქტიურება</span>
            </button>
          )}

          {exploded && (
            <button
              id="reset-bomb-btn"
              onClick={handleStartBomb}
              className="py-3 px-6 bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-500 hover:to-orange-400 text-white font-extrabold rounded-2xl shadow-lg transition active:scale-95 cursor-pointer"
            >
              <span>🔄 თავიდან იგივე თემაზე</span>
            </button>
          )}
        </div>
      </div>

      {/* Footer Controls */}
      <div className="space-y-3">
        <button
          id="next-bomb-cat-btn"
          onClick={handleNextCategory}
          className="w-full py-4 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-200 font-extrabold rounded-2xl shadow-lg flex items-center justify-center gap-2 text-sm transition active:scale-95 cursor-pointer"
        >
          <span>შემდეგი კატეგორია</span>
          <ArrowRight className="w-4 h-4" />
        </button>

        <button
          id="bomb-home-btn"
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

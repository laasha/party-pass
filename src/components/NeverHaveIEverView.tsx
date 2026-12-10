import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Flame, ArrowRight, RotateCcw, Home, Sparkles, GlassWater } from 'lucide-react';
import { NEVER_HAVE_I_EVER_PROMPTS, NeverHaveIEverPrompt } from '../data/neverHaveIEverPrompts';
import { EN_NEVER_HAVE_I_EVER_PROMPTS } from '../data/englishDecks';
import { useGameStore } from '../store/useGameStore';
import { useI18nStore } from '../store/useI18nStore';
import { useSettingsStore } from '../store/useSettingsStore';
import { useSoundEffects } from '../hooks/useSoundEffects';
import { GameIcon } from './GameIcons';
import { FastStartPresets } from './FastStartPresets';
import { buildSmartDeck, markDeckItemSeen, recordCategorySignal } from '../utils/smartDeck';

export const NeverHaveIEverView: React.FC = () => {
  const { players, addScore, syncLiveState, resetToCatalog } = useGameStore();
  const { lang } = useI18nStore();
  const { playFlip, vibrate } = useSoundEffects();
  const [selectedCategory, setSelectedCategory] = useState<'ALL' | 'PARTY' | 'MILD' | 'SPICY'>('ALL');
  const [promptsQueue, setPromptsQueue] = useState<NeverHaveIEverPrompt[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [confessedThisCard, setConfessedThisCard] = useState<string[]>([]);
  const [sessionShots, setSessionShots] = useState<Record<string, number>>({});

  const { familySafeMode } = useSettingsStore();

  React.useEffect(() => {
    const base = lang === 'ka' ? NEVER_HAVE_I_EVER_PROMPTS : EN_NEVER_HAVE_I_EVER_PROMPTS;
    const raw = base.filter((p) => {
      if (familySafeMode && p.category === 'SPICY') return false;
      return selectedCategory === 'ALL' ? true : p.category === selectedCategory;
    });
    setPromptsQueue(buildSmartDeck(`nhie_${lang}`, raw, (p) => p.id, (p) => p.category));
    setCurrentIndex(0);
  }, [selectedCategory, familySafeMode, lang]);

  const currentPrompt: NeverHaveIEverPrompt = promptsQueue[currentIndex % (promptsQueue.length || 1)] || NEVER_HAVE_I_EVER_PROMPTS[0];

  React.useEffect(() => {
    if (currentPrompt?.id) {
      markDeckItemSeen('nhie', currentPrompt.id);
    }
  }, [currentPrompt?.id]);

  const handleNext = () => {
    playFlip();
    vibrate(30);
    setConfessedThisCard([]);
    setCurrentIndex((prev) => prev + 1);
    syncLiveState({ phase: 'NEVER_HAVE_I_EVER', index: currentIndex + 1 });
  };

  const handleIncrementShot = (playerId: string) => {
    playFlip();
    vibrate(20);
    if (!confessedThisCard.includes(playerId)) {
      setConfessedThisCard((prev) => [...prev, playerId]);
    }
    setSessionShots((prev) => ({ ...prev, [playerId]: (prev[playerId] || 0) + 1 }));
    recordCategorySignal('nhie', currentPrompt.category, 1);
    addScore(playerId, 1);
  };

  const topSinner = players.length > 0
    ? [...players].sort((a, b) => (sessionShots[b.id] || 0) - (sessionShots[a.id] || 0))[0]
    : null;
  const topSinnerShots = topSinner ? (sessionShots[topSinner.id] || 0) : 0;

  return (
    <div className="w-full max-w-md mx-auto p-4 text-white text-center flex flex-col justify-between min-h-[80vh]">
      
      {/* Title Header */}
      <div>
        <div className="flex items-center justify-center gap-3 mb-2">
          <div className="w-14 h-14 rounded-2xl bg-slate-950/80 border border-purple-500/40 flex items-center justify-center shadow-lg shadow-purple-900/50">
            <GameIcon gameType="NEVER_HAVE_I_EVER" size="md" />
          </div>
          <h2 className="text-2xl font-black bg-gradient-to-r from-purple-300 via-pink-200 to-amber-300 bg-clip-text text-transparent">
            მე არასოდეს... 🍸
          </h2>
        </div>

        {/* Category Filters */}
        <div className="flex justify-center gap-1.5 mt-3">
          {[
            { id: 'ALL', label: 'ყველა 🌟' },
            { id: 'MILD', label: 'მსუბუქი 😇' },
            { id: 'PARTY', label: 'წვეულება 🎉' },
            { id: 'SPICY', label: '18+ 🔞' }
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setSelectedCategory(cat.id as typeof selectedCategory);
                setCurrentIndex(0);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
                selectedCategory === cat.id
                  ? 'bg-pink-600/40 text-pink-200 border-pink-500/60'
                  : 'bg-slate-900 text-slate-400 border-slate-800 hover:border-slate-700'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Prompt Card */}
      <div className="my-auto py-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPrompt.id + currentIndex}
            initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.9, rotate: 2 }}
            transition={{ duration: 0.2 }}
            className="w-full bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 border-2 border-pink-500/40 rounded-3xl p-6 sm:p-8 flex flex-col items-center justify-between min-h-[300px] shadow-2xl relative overflow-hidden"
          >
            {/* Top Category Badge */}
            <span className="px-3.5 py-1 rounded-full text-[10px] font-black tracking-widest uppercase border bg-pink-950/60 border-pink-800 text-pink-300">
              {currentPrompt.category === 'SPICY' ? '🔞 18+ ცხარე' : currentPrompt.category === 'PARTY' ? '🎉 წვეულება' : '😇 მსუბუქი'}
            </span>

            {/* Main Prompt Text */}
            <h1 className="text-2xl sm:text-3xl font-black text-white leading-snug my-6 tracking-tight">
              "{currentPrompt.text}"
            </h1>

            {/* Bottom Rules Indicator */}
            <div className="flex flex-col items-center gap-1.5">
              <div className="flex items-center gap-1.5 text-xs text-amber-300/90 font-bold bg-amber-950/40 border border-amber-800/40 px-3.5 py-2 rounded-xl">
                <GlassWater className="w-4 h-4 text-amber-400" />
                <span>ვისაც გაუკეთებია, დალიეთ შოტი! 🍻</span>
              </div>
              {topSinner && topSinnerShots > 0 && (
                <span className="text-[11px] font-extrabold text-pink-300">
                  😈 ყველაზე ცოდვილი: {topSinner.name} ({topSinnerShots} შოტი) • ამ კარტზე: {confessedThisCard.length}
                </span>
              )}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Player Drink Counter or Quick Presets */}
        {players.length === 0 ? (
          <div className="mt-4">
            <FastStartPresets />
          </div>
        ) : (
          <div className="mt-4 bg-slate-900 border border-slate-800 rounded-2xl p-3">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                🍺 ვისაც გაუკეთებია, დააჭირეთ სახელს:
              </span>
              <button
                onClick={() => {
                  playFlip();
                  setSessionShots({});
                  setConfessedThisCard([]);
                }}
                className="text-[10px] font-bold text-amber-400 hover:text-amber-300 underline cursor-pointer"
              >
                🔄 განულება
              </button>
            </div>
            <div className="flex flex-wrap justify-center gap-2">
              {(() => {
                const maxScore = Math.max(...players.map((p) => sessionShots[p.id] || 0), 0);
                return players.map((player) => {
                  const shots = sessionShots[player.id] || 0;
                  const isLeader = maxScore > 0 && shots === maxScore;
                  return (
                    <button
                      key={player.id}
                      onClick={() => handleIncrementShot(player.id)}
                      className={`px-3 py-2 rounded-xl flex items-center gap-2 text-xs font-extrabold text-white transition active:scale-95 cursor-pointer shadow-md border ${
                        isLeader
                          ? 'bg-amber-950/80 border-amber-400 ring-2 ring-amber-400/40'
                          : 'bg-slate-950 hover:bg-slate-800 border-slate-700/80'
                      }`}
                    >
                      <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: player.avatarColor || '#F59E0B' }} />
                      <span>{player.name}</span>
                      {isLeader && <span className="text-xs animate-bounce" title="შოტების ლიდერი">👑</span>}
                      <span className="bg-amber-500 text-slate-950 px-2 py-0.5 rounded-md text-[11px] font-black">
                        🍺 {shots}
                      </span>
                    </button>
                  );
                });
              })()}
            </div>
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="space-y-3">
        <button
          id="next-never-have-i-ever-btn"
          onClick={handleNext}
          className="w-full py-4 bg-gradient-to-r from-pink-600 via-rose-600 to-amber-500 hover:from-pink-500 hover:to-amber-400 text-white font-black rounded-2xl shadow-lg shadow-pink-900/40 flex items-center justify-center gap-2 text-base transition active:scale-95 cursor-pointer"
        >
          <span>შემდეგი ბარათი</span>
          <ArrowRight className="w-5 h-5" />
        </button>

        <button
          id="never-home-btn"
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

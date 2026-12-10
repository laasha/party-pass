import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Home, Clock, BarChart3, Trophy } from 'lucide-react';
import { MOST_LIKELY_TO_PROMPTS, MostLikelyToPrompt } from '../data/mostLikelyToPrompts';
import { EN_MOST_LIKELY_TO_PROMPTS } from '../data/englishDecks';
import { useGameStore } from '../store/useGameStore';
import { useI18nStore } from '../store/useI18nStore';
import { useSoundEffects } from '../hooks/useSoundEffects';
import { GameIcon } from './GameIcons';
import { FastStartPresets } from './FastStartPresets';
import { triggerConfetti } from '../utils/confetti';
import { buildSmartDeck, markDeckItemSeen, recordCategorySignal } from '../utils/smartDeck';

export const MostLikelyToView: React.FC = () => {
  const {
    players,
    addScore,
    syncLiveState,
    remoteVotes,
    clearRemoteVotes,
    submitRemoteVote,
    joinedRoomCode,
    resetToCatalog
  } = useGameStore();
  const { lang, t } = useI18nStore();
  const { playFlip, playTick, playGong, playWin, vibrate } = useSoundEffects();
  const [deck, setDeck] = useState<MostLikelyToPrompt[]>(() => {
    const source = lang === 'ka' ? MOST_LIKELY_TO_PROMPTS : EN_MOST_LIKELY_TO_PROMPTS;
    return buildSmartDeck(`most_likely_to_${lang}`, source, (p) => p.id, (p) => p.category);
  });
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const source = lang === 'ka' ? MOST_LIKELY_TO_PROMPTS : EN_MOST_LIKELY_TO_PROMPTS;
    setDeck(buildSmartDeck(`most_likely_to_${lang}`, source, (p) => p.id, (p) => p.category));
    setCurrentIndex(0);
  }, [lang]);
  const [countdown, setCountdown] = useState<number | null>(null);
  const [votes, setVotes] = useState<Record<string, number>>({});
  const [showResults, setShowResults] = useState(false);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
  };

  useEffect(() => () => clearTimers(), []);

  const currentPrompt: MostLikelyToPrompt = deck[currentIndex % (deck.length || 1)] || MOST_LIKELY_TO_PROMPTS[0];

  useEffect(() => {
    if (currentPrompt?.id) {
      markDeckItemSeen('most_likely_to', currentPrompt.id);
    }
  }, [currentPrompt?.id]);

  const handleNext = () => {
    clearTimers();
    playFlip();
    vibrate(30);
    setCountdown(null);
    setVotes({});
    clearRemoteVotes();
    setShowResults(false);
    setCurrentIndex((prev) => prev + 1);
    syncLiveState({ phase: 'MOST_LIKELY_TO', index: currentIndex + 1 });
  };

  const startCountdown = () => {
    clearTimers();
    setCountdown(3);
    playTick();

    timersRef.current.push(
      setTimeout(() => { setCountdown(2); playTick(); }, 1000),
      setTimeout(() => { setCountdown(1); playTick(); }, 2000),
      setTimeout(() => {
        setCountdown(0);
        playGong();
        vibrate([100, 50, 100]);
      }, 3000)
    );
  };

  const handleVotePlayer = (playerId: string) => {
    if (showResults) return;
    playFlip();
    vibrate(20);
    if (joinedRoomCode) {
      submitRemoteVote(playerId);
      return;
    }
    setVotes((prev) => ({ ...prev, [playerId]: (prev[playerId] || 0) + 1 }));
  };

  const combinedVotes: Record<string, number> = {};
  players.forEach((p) => {
    combinedVotes[p.id] = (votes[p.id] || 0) + (remoteVotes[p.id] || 0);
  });
  const totalVotes = Object.values(combinedVotes).reduce((acc, v) => acc + v, 0);

  const handleRevealResults = () => {
    if (totalVotes === 0) return;
    setShowResults(true);
    playWin();
    triggerConfetti();
    const topEntry = Object.entries(combinedVotes).sort((a, b) => b[1] - a[1])[0];
    if (topEntry) {
      addScore(topEntry[0], 1);
    }
    recordCategorySignal('most_likely_to', currentPrompt.category, 1);
    syncLiveState({ phase: 'MOST_LIKELY_RESULTS', votes: combinedVotes, prompt: currentPrompt.text });
  };

  const topPlayerId = Object.entries(combinedVotes).sort((a, b) => b[1] - a[1])[0]?.[0];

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
          წაიკითხეთ კითხვა, დაითვალეთ 3-2-1, ან მიეცით ხმა პირდაპირ ეკრანზე!
        </p>
      </div>

      {/* Card */}
      <div className="my-auto py-4 space-y-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPrompt.id + currentIndex}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.2 }}
            className="w-full bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 border-2 border-amber-500/40 rounded-3xl p-6 flex flex-col items-center justify-between min-h-[240px] shadow-2xl relative overflow-hidden"
          >
            {/* Top Badge */}
            <span className="px-3.5 py-1 rounded-full text-[10px] font-black tracking-widest uppercase border bg-amber-950/60 border-amber-800 text-amber-300">
              👉 თითის გაშვერა & ხმის მიცემა
            </span>

            {/* Main Prompt Text */}
            <h1 className="text-2xl sm:text-3xl font-black text-white leading-snug my-5 tracking-tight">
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

        {/* Live Group Voting Panel or Quick Presets */}
        {players.length === 0 ? (
          <FastStartPresets />
        ) : (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-3.5 text-left space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-amber-300 flex items-center gap-1.5">
                <BarChart3 className="w-3.5 h-3.5" />
                <span>ხმის მიცემა ({totalVotes} ხმა)</span>
              </span>
              {totalVotes > 0 && !showResults && (
                <button
                  type="button"
                  onClick={handleRevealResults}
                  className="px-2.5 py-1 rounded-lg bg-amber-500 text-slate-950 text-[10px] font-black cursor-pointer hover:bg-amber-400"
                >
                  შედეგის ჩვენება 📊
                </button>
              )}
            </div>

            <div className="grid grid-cols-2 gap-2">
              {players.map((p) => {
                const count = combinedVotes[p.id] || 0;
                const pct = totalVotes > 0 ? Math.round((count / totalVotes) * 100) : 0;
                const isWinner = showResults && p.id === topPlayerId;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => handleVotePlayer(p.id)}
                    className={`relative overflow-hidden p-2.5 rounded-xl border text-left transition cursor-pointer ${
                      isWinner
                        ? 'bg-amber-950/60 border-amber-400 text-amber-200'
                        : 'bg-slate-950 border-slate-800 hover:border-amber-500/40 text-white'
                    }`}
                  >
                    {showResults && (
                      <div
                        className="absolute inset-y-0 left-0 bg-amber-500/20 transition-all duration-500"
                        style={{ width: `${pct}%` }}
                      />
                    )}
                    <div className="relative z-10 flex items-center justify-between text-xs font-bold">
                      <span className="truncate flex items-center gap-1">
                        {isWinner && <Trophy className="w-3 h-3 text-amber-400 shrink-0" />}
                        {p.name}
                      </span>
                      <span className="text-amber-400 font-mono text-[11px]">
                        {showResults ? `${pct}%` : count > 0 ? `+${count}` : ''}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}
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

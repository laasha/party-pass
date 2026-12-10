import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Home, Sparkles, ThumbsUp, Wine, UserCheck } from 'lucide-react';
import { TOAST_PROMPTS, TOAST_CATEGORIES, ToastPrompt, ToastCategory } from '../data/toastPrompts';
import { EN_TOAST_PROMPTS } from '../data/englishDecks';
import { useGameStore } from '../store/useGameStore';
import { useI18nStore } from '../store/useI18nStore';
import { useSoundEffects } from '../hooks/useSoundEffects';
import { TimerControl } from './TimerControl';
import { GameIcon } from './GameIcons';
import { triggerVictoryFireworks } from '../utils/confetti';
import { aiHostEngine } from '../utils/aiHostEngine';
import { buildSmartDeck, markDeckItemSeen } from '../utils/smartDeck';

export const ToastMasterView: React.FC = () => {
  const { players, addScore, syncLiveState, resetToCatalog } = useGameStore();
  const { lang } = useI18nStore();
  const { playWin, playFlip, vibrate } = useSoundEffects();

  const [selectedCategory, setSelectedCategory] = useState<ToastCategory | 'ALL'>('ALL');
  const [isSupraOrder, setIsSupraOrder] = useState(false);
  const [speakerIdx, setSpeakerIdx] = useState(0);
  const [queue, setQueue] = useState<ToastPrompt[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [applauseCount, setApplauseCount] = useState(0);

  useEffect(() => {
    const base = lang === 'ka' ? TOAST_PROMPTS : EN_TOAST_PROMPTS;
    const raw = base.filter((p) => selectedCategory === 'ALL' || p.category === selectedCategory);
    if (isSupraOrder) {
      setQueue(raw);
    } else {
      setQueue(buildSmartDeck(`toast_master_${lang}`, raw, (t) => t.id, (t) => t.category));
    }
    setCurrentIndex(0);
    setApplauseCount(0);
  }, [selectedCategory, isSupraOrder, lang]);

  const currentItem = queue[currentIndex % (queue.length || 1)] || TOAST_PROMPTS[0];

  useEffect(() => {
    if (currentItem?.id && !isSupraOrder) {
      markDeckItemSeen('toast_master', currentItem.id);
    }
  }, [currentItem?.id, isSupraOrder]);
  const currentSpeaker = players.length > 0 ? players[speakerIdx % players.length] : null;

  useEffect(() => {
    syncLiveState({
      phase: 'TOAST_MASTER',
      topic: currentItem.topic,
      speaker: currentSpeaker?.name,
      applauseCount
    });
  }, [currentItem.topic, currentSpeaker?.name, applauseCount, syncLiveState]);

  const handleNext = () => {
    playFlip();
    vibrate(30);
    setApplauseCount(0);
    setCurrentIndex(prev => prev + 1);
    if (players.length > 0) {
      setSpeakerIdx(prev => (prev + 1) % players.length);
    }
  };

  const handleApplause = () => {
    playWin();
    vibrate([40, 40, 80]);
    triggerVictoryFireworks();
    setApplauseCount(prev => prev + 1);
    if (currentSpeaker) {
      addScore(currentSpeaker.id, 1);
    }
  };

  return (
    <div className="w-full max-w-lg mx-auto p-4 text-white text-center flex flex-col justify-between min-h-[85vh]">
      
      {/* Top Header */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="p-1 rounded-2xl bg-slate-950/80 border border-amber-400/50 shadow-lg">
              <GameIcon gameType="TOAST_MASTER" size="sm" />
            </div>
            <div className="text-left">
              <h2 className="text-lg font-black tracking-wide text-white">სუფრის თამადა 🍷</h2>
              <span className="text-[10px] text-amber-400 font-bold uppercase tracking-wider">
                სადღეგრძელოების ოსტატი
              </span>
            </div>
          </div>

          <button
            onClick={resetToCatalog}
            className="px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white transition flex items-center gap-1.5 text-xs font-bold cursor-pointer"
            title="კატალოგში დაბრუნება"
          >
            <Home className="w-4 h-4" />
            <span className="hidden sm:inline">კატალოგი</span>
          </button>
        </div>

        {/* Toast Category Selector Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none justify-start sm:justify-center">
          <button
            onClick={() => setSelectedCategory('ALL')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap border transition ${
              selectedCategory === 'ALL'
                ? 'bg-amber-500 text-slate-950 border-amber-400 font-black'
                : 'bg-slate-900/80 text-slate-400 border-slate-800 hover:text-white'
            }`}
          >
            ყველა 🌟
          </button>
          {TOAST_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap border transition ${
                selectedCategory === cat.id
                  ? 'bg-amber-500 text-slate-950 border-amber-400 font-black'
                  : 'bg-slate-900/80 text-slate-400 border-slate-800 hover:text-white'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Supra Mode & Speaker Banner */}
        <div className="flex flex-wrap items-center justify-between gap-2 mt-2 mb-1">
          <button
            type="button"
            onClick={() => setIsSupraOrder((v) => !v)}
            className={`px-3 py-1 rounded-xl text-[11px] font-bold border flex items-center gap-1.5 cursor-pointer transition ${
              isSupraOrder
                ? 'bg-amber-500/20 border-amber-400 text-amber-300'
                : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            <Wine className="w-3.5 h-3.5" />
            <span>{isSupraOrder ? 'ტრადიციული სუფრის რიგი 👑' : 'შემთხვევითი სადღეგრძელო 🎲'}</span>
          </button>

          {currentSpeaker && (
            <div className="px-3 py-1 rounded-xl bg-amber-950/60 border border-amber-500/40 text-amber-200 text-[11px] font-bold flex items-center gap-1.5">
              <UserCheck className="w-3.5 h-3.5 text-amber-400" />
              <span>ყანწი უჭირავს: {currentSpeaker.name}</span>
            </div>
          )}
        </div>
      </div>

      {/* Main Toast Prompt Card */}
      <div className="my-auto py-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentItem.id + currentIndex}
            initial={{ opacity: 0, scale: 0.92, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: -10 }}
            className="bg-gradient-to-b from-amber-950/80 via-rose-950/40 to-slate-950 border-2 border-amber-500/60 rounded-3xl p-6 shadow-2xl relative overflow-hidden text-center backdrop-blur-xl"
          >
            {/* Ambient Vine Glow */}
            <div className="absolute -top-16 -right-16 w-36 h-36 bg-amber-500/20 rounded-full blur-3xl pointer-events-none" />

            <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-amber-950/90 border border-amber-400/60 text-amber-300 font-extrabold text-[11px] uppercase tracking-wider mb-4 shadow-md">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>{currentItem.categoryNameName || 'სადღეგრძელო'}</span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-black text-white leading-tight mb-4 drop-shadow-md">
              {currentItem.topic}
            </h3>

            <p className="text-xs text-amber-200/80 italic max-w-sm mx-auto bg-amber-950/40 border border-amber-500/20 rounded-xl p-3 mb-6">
              💡 {currentItem.hint}
            </p>

            {/* Timer Control */}
            <div className="my-4">
              <TimerControl key={`toast-timer-${currentIndex}`} durationSeconds={45} autoStart={false} />
            </div>

            {/* Cheer & Applause Reaction Button + AI Tamada Voice Trigger */}
            <div className="pt-4 border-t border-amber-500/20 flex flex-wrap items-center justify-center gap-3">
              <button
                onClick={() => {
                  aiHostEngine.speak(`სადღეგრძელოს თემა: ${currentItem.topic}. ${currentItem.hint}`);
                }}
                className="px-4 py-2 rounded-2xl bg-purple-950/80 hover:bg-purple-900 border border-purple-500/50 text-amber-300 font-extrabold text-xs flex items-center gap-2 transition active:scale-95 cursor-pointer shadow-md"
                title="AI თამადის გახმოვანება 🎤"
              >
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>AI თამადა 🎤</span>
              </button>

              <button
                onClick={handleApplause}
                className="px-4 py-2 rounded-2xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/50 text-amber-300 font-extrabold text-xs flex items-center gap-2 transition active:scale-95 cursor-pointer shadow-md"
              >
                <ThumbsUp className="w-4 h-4 text-amber-400" />
                <span>ვაშა! ტაში 👏 ({applauseCount})</span>
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Next Toast Action */}
      <button
        onClick={handleNext}
        className="w-full py-4 bg-gradient-to-r from-amber-400 via-orange-500 to-rose-600 hover:from-amber-300 hover:to-rose-500 text-slate-950 font-black rounded-2xl shadow-xl shadow-amber-900/50 flex items-center justify-center gap-2 text-base transition active:scale-95 cursor-pointer"
      >
        <span>შემდეგი სადღეგრძელო 🍷</span>
        <ArrowRight className="w-5 h-5" />
      </button>

    </div>
  );
};

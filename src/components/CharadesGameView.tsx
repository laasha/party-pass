import React, { useState, useEffect } from 'react';
import { Check, X, Home, Flame, UserCheck } from 'lucide-react';
import { CHARADES_PROMPTS, CharadesPrompt } from '../data/charadesPrompts';
import { EN_CHARADES_PROMPTS } from '../data/englishDecks';
import { useGameStore } from '../store/useGameStore';
import { useI18nStore } from '../store/useI18nStore';
import { useSoundEffects } from '../hooks/useSoundEffects';
import { TimerControl } from './TimerControl';
import { GameIcon } from './GameIcons';
import { buildSmartDeck, markDeckItemSeen } from '../utils/smartDeck';

const TWIST_MODIFIERS = [
  null,
  null,
  '🧊 ტვისტი: მხოლოდ 1 ხელით!',
  null,
  '🗿 ტვისტი: გაყინული სახით (მიმიკის გარეშე)!',
  null,
  '⚡ ტვისტი: 2x სწრაფად!'
];

export const CharadesGameView: React.FC = () => {
  const { players, addScore, syncLiveState, resetToCatalog } = useGameStore();
  const { lang } = useI18nStore();
  const { playWin, playCorrect, playWrong, vibrate } = useSoundEffects();

  const [queue, setQueue] = useState<CharadesPrompt[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [playerIdx, setPlayerIdx] = useState(0);

  useEffect(() => {
    const source = lang === 'ka' ? CHARADES_PROMPTS : EN_CHARADES_PROMPTS;
    setQueue(buildSmartDeck(`charades_${lang}`, source, (c) => c.id, (c) => c.category));
    setCurrentIndex(0);
  }, [lang]);

  const currentItem = queue[currentIndex % (queue.length || 1)] || CHARADES_PROMPTS[0];

  useEffect(() => {
    if (currentItem?.id) {
      markDeckItemSeen('charades', currentItem.id);
    }
  }, [currentItem?.id]);
  const currentActor = players.length > 0 ? players[playerIdx % players.length] : null;
  const activeTwist = TWIST_MODIFIERS[currentIndex % TWIST_MODIFIERS.length];

  useEffect(() => {
    syncLiveState({
      phase: 'CHARADES',
      actor: currentActor?.name,
      score,
      streak
    });
  }, [currentActor?.name, score, streak, syncLiveState]);

  const handleCorrect = () => {
    playCorrect();
    vibrate(40);
    setScore(prev => prev + 1);
    setStreak(prev => prev + 1);
    if (currentActor) addScore(currentActor.id, 1);
    setCurrentIndex(prev => prev + 1);
  };

  const handleSkip = () => {
    playWrong();
    vibrate(20);
    setStreak(0);
    setCurrentIndex(prev => prev + 1);
  };

  const handleNextActor = () => {
    if (players.length > 0) {
      setPlayerIdx(prev => (prev + 1) % players.length);
    }
    setStreak(0);
    setCurrentIndex(prev => prev + 1);
  };

  return (
    <div className="w-full max-w-md mx-auto p-4 text-white text-center flex flex-col justify-between min-h-[85vh]">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-1 rounded-2xl bg-slate-950/80 border border-amber-400/50 shadow-lg">
            <GameIcon gameType="CHARADES" size="sm" />
          </div>
          <div className="text-left">
            <h2 className="text-lg font-black tracking-wide text-white">პანტომიმა / ჟესტები 🎭</h2>
            <span className="text-[10px] text-amber-400 font-bold uppercase tracking-wider">
              მხოლოდ ჟესტებით!
            </span>
          </div>
        </div>

        <button
          onClick={resetToCatalog}
          className="px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white flex items-center gap-1.5 text-xs font-bold cursor-pointer"
          title="კატალოგში დაბრუნება"
        >
          <Home className="w-4 h-4" />
          <span className="hidden sm:inline">კატალოგი</span>
        </button>
      </div>

      {/* Main Game Area */}
      <div className="my-auto py-6">
        <div className="bg-gradient-to-b from-amber-950/60 via-slate-900 to-slate-950 border-2 border-amber-500/50 rounded-3xl p-6 shadow-2xl relative overflow-hidden">
          <div className="flex flex-wrap items-center justify-center gap-2 mb-4">
            <span className="text-[10px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
              {currentItem.hint}
            </span>
            {streak >= 2 && (
              <span className="text-[10px] font-black px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 flex items-center gap-1">
                <Flame className="w-3 h-3" /> {streak}x სტრიქი
              </span>
            )}
          </div>

          {currentActor && (
            <div className="mb-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-slate-950/80 border border-slate-800 text-xs font-bold text-amber-200">
              <UserCheck className="w-3.5 h-3.5 text-amber-400" />
              <span>აჩვენებს: {currentActor.name}</span>
              {players.length > 1 && (
                <button
                  type="button"
                  onClick={handleNextActor}
                  className="ml-2 text-[10px] text-purple-300 hover:text-white underline cursor-pointer"
                >
                  შემდეგი
                </button>
              )}
            </div>
          )}

          {activeTwist && (
            <div className="mb-3 px-3 py-1.5 rounded-xl bg-purple-950/70 border border-purple-500/40 text-purple-200 text-xs font-black animate-pulse">
              {activeTwist}
            </div>
          )}

          <h1 className="text-3xl sm:text-4xl font-black text-white leading-tight my-5 tracking-tight">
            {currentItem.word}
          </h1>

          <div className="flex items-center justify-center gap-2 text-xs text-slate-400 bg-slate-950/60 p-2.5 rounded-xl border border-slate-800 mb-6">
            <span>🤫 აკრძალულია ხმის ამოღება & ლაპარაკი!</span>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 justify-center">
            <button
              onClick={handleSkip}
              className="flex-1 py-4 bg-slate-800 hover:bg-slate-700 text-slate-300 font-extrabold rounded-2xl flex items-center justify-center gap-2 transition active:scale-95 cursor-pointer text-sm"
            >
              <X className="w-5 h-5 text-red-400" />
              <span>გამოტოვება</span>
            </button>

            <button
              onClick={handleCorrect}
              className="flex-1 py-4 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-black rounded-2xl shadow-lg shadow-emerald-900/30 flex items-center justify-center gap-2 transition active:scale-95 cursor-pointer text-sm"
            >
              <Check className="w-5 h-5 text-slate-950" />
              <span>გამოიცნეს (+1)</span>
            </button>
          </div>
        </div>
      </div>

      {/* Timer & Score Bar */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex items-center justify-between">
        <div className="text-left">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">
            გამოცნობილი ქულა:
          </span>
          <span className="text-2xl font-black text-amber-400">
            {score} ქულა
          </span>
        </div>

        <TimerControl durationSeconds={60} autoStart={true} onTimeUp={playWin} />
      </div>
    </div>
  );
};

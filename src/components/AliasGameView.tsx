import React, { useEffect, useState } from 'react';
import { Play, CheckCircle2, XCircle, Clock, Award, ArrowRight, Flame } from 'lucide-react';
import { useGameStore } from '../store/useGameStore';
import { PlayerManager } from './PlayerManager';
import { FastStartPresets } from './FastStartPresets';
import { useTimer } from '../hooks/useTimer';
import { useSoundEffects } from '../hooks/useSoundEffects';
import { GameIcon } from './GameIcons';

export const AliasGameView: React.FC = () => {
  const {
    gamePhase,
    players,
    teams,
    isTeamMode,
    config,
    setGameConfig,
    startGame,
    activePlayerIndex,
    currentAliasWord,
    aliasRoundScore,
    aliasCorrectWords,
    aliasSkippedWords,
    aliasAnswer,
    endGame,
    syncLiveState,
    resetToCatalog,
    restartSameGame
  } = useGameStore();

  const { playCorrect, playWrong, playAlert } = useSoundEffects();
  const [streak, setStreak] = useState(0);
  const [isLastWordMode, setIsLastWordMode] = useState(false);

  const activePlayer = players[activePlayerIndex];

  // Active Team (if team mode enabled)
  const activeTeam = isTeamMode && activePlayer
    ? teams.find(t => t.playerIds.includes(activePlayer.id)) || teams[activePlayerIndex % teams.length]
    : null;

  // Categories
  const categories = [
    { id: 'all', label: 'ყველა თემა 🌟' },
    { id: 'georgian_culture', label: 'ქართული კულტურა 🍷' },
    { id: 'general', label: 'ზოგადი 💡' },
    { id: 'movies', label: 'ფილმები 🎬' },
    { id: 'party_18', label: '18+ წვეულება 🔞' },
    { id: 'kids', label: 'ბავშვები 🎈' }
  ];

  // Timer for active round — resets automatically per player/round
  const { timeLeft, resetAndStart } = useTimer({
    initialSeconds: config.timerDuration,
    onTimeUp: () => {
      playAlert();
      setIsLastWordMode(true);
    },
    autoStart: true
  });

  // Whenever a new round starts or active player changes, reset and auto-start timer atomically
  useEffect(() => {
    if (gamePhase === 'PLAYING') {
      setStreak(0);
      setIsLastWordMode(false);
      resetAndStart(config.timerDuration);
    }
  }, [gamePhase, activePlayerIndex, config.timerDuration, resetAndStart]);

  useEffect(() => {
    if (gamePhase === 'PLAYING') {
      syncLiveState({
        phase: isLastWordMode ? 'LAST_WORD' : 'PLAYING',
        playerName: activePlayer?.name,
        score: aliasRoundScore,
        timeLeft,
        streak
      });
    }
  }, [gamePhase, isLastWordMode, activePlayer?.name, aliasRoundScore, timeLeft, streak, syncLiveState]);

  const handleCorrect = () => {
    playCorrect();
    setStreak((s) => s + 1);
    aliasAnswer(true);
    if (isLastWordMode) {
      setIsLastWordMode(false);
      endGame();
    }
  };

  const handleSkip = () => {
    playWrong();
    setStreak(0);
    aliasAnswer(false);
    if (isLastWordMode) {
      setIsLastWordMode(false);
      endGame();
    }
  };

  // Render Setup
  if (gamePhase === 'SETUP') {
    return (
      <div className="w-full max-w-2xl mx-auto p-4 text-white">
        
        {/* Title */}
        <div className="text-center mb-6">
          <div className="w-20 h-20 mx-auto rounded-3xl bg-slate-950/80 border border-amber-500/30 flex items-center justify-center shadow-xl shadow-amber-900/40 mb-3">
            <GameIcon gameType="ALIAS" size="lg" />
          </div>
          <h2 className="text-3xl font-black bg-gradient-to-r from-amber-300 via-yellow-200 to-orange-400 bg-clip-text text-transparent">
            ალიასი (ALIAS) 🗣️
          </h2>
          <p className="text-xs text-slate-400 mt-1 max-w-md mx-auto">
            ხსნით სიტყვებს სინონიმებითა და მინიშნებებით, იგივე სიტყვის გამოყენების გარეშე!
          </p>
        </div>

        {/* Player setup */}
        <div className="mb-6">
          <FastStartPresets />
          <PlayerManager />
        </div>

        {/* Config Options */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 mb-6 shadow-xl space-y-4">
          <h3 className="font-bold text-sm text-slate-300 flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-amber-400" />
            ალიასის პარამეტრები
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Timer Duration */}
            <div>
              <label className="text-xs text-slate-400 font-semibold block mb-1.5">
                რაუნდის დრო (წამები)
              </label>
              <div className="flex gap-2">
                {[30, 60, 90].map((sec) => (
                  <button
                    key={sec}
                    id={`alias-timer-btn-${sec}`}
                    type="button"
                    onClick={() => setGameConfig({ timerDuration: sec })}
                    className={`flex-1 py-2 rounded-xl text-xs font-bold border transition ${
                      config.timerDuration === sec
                        ? 'bg-amber-600/30 text-amber-300 border-amber-500/50'
                        : 'bg-slate-800 text-slate-400 border-slate-700'
                    }`}
                  >
                    {sec}წმ
                  </button>
                ))}
              </div>
            </div>

            {/* Target Score */}
            <div>
              <label className="text-xs text-slate-400 font-semibold block mb-1.5">
                მიზნობრივი ქულები
              </label>
              <select
                id="alias-points-to-win"
                value={config.pointsToWin || 30}
                onChange={(e) => setGameConfig({ pointsToWin: Number(e.target.value) })}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2 text-xs font-semibold text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
              >
                <option value={20}>20 ქულა (სწრაფი)</option>
                <option value={30}>30 ქულა (სტანდარტული)</option>
                <option value={50}>50 ქულა (მარათონი)</option>
              </select>
            </div>

          </div>

          {/* Categories */}
          <div>
            <label className="text-xs text-slate-400 font-semibold block mb-1.5">
              სიტყვების თემატიკა
            </label>
            <div className="flex flex-wrap gap-1.5">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  id={`alias-cat-${cat.id}`}
                  type="button"
                  onClick={() => setGameConfig({ category: cat.id })}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${
                    config.category === cat.id
                      ? 'bg-amber-600/30 text-amber-300 border-amber-500/50'
                      : 'bg-slate-800 text-slate-400 border-slate-700'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* Start Button */}
        <button
          id="start-alias-game-btn"
          onClick={startGame}
          disabled={players.length < 2}
          className={`w-full py-4 font-black rounded-2xl shadow-lg flex items-center justify-center gap-2 text-base transition active:scale-95 ${
            players.length >= 2
              ? 'bg-gradient-to-r from-amber-500 via-orange-500 to-yellow-400 hover:from-amber-400 hover:to-yellow-300 text-slate-950 shadow-amber-900/40 cursor-pointer'
              : 'bg-slate-800 text-slate-500 border border-slate-700 cursor-not-allowed'
          }`}
        >
          <Play className="w-5 h-5 fill-current" />
          <span>თამაშის დაწყება</span>
        </button>

      </div>
    );
  }

  // Render Active Gameplay
  if (gamePhase === 'PLAYING') {
    return (
      <div className="w-full max-w-xl mx-auto p-4 text-white flex flex-col justify-between min-h-[85vh]">
        
        {/* Top Info Banner */}
        <div className="flex items-center justify-between bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-lg">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center font-black text-amber-400 text-sm">
              {activePlayer?.name?.[0] || 'P'}
            </div>
            <div>
              <div className="text-[11px] text-slate-400 font-semibold uppercase tracking-wider">
                {isTeamMode && activeTeam ? `გუნდი: ${activeTeam.name}` : 'ხსნის მოთამაშე'}
              </div>
              <div className="font-extrabold text-base text-white">
                {activePlayer?.name || 'მოთამაშე'}
              </div>
            </div>
          </div>

          {/* Timer Display */}
          <div className={`px-4 py-2 rounded-xl border flex items-center gap-2 font-mono font-black text-lg ${
            timeLeft <= 10
              ? 'bg-red-950/80 border-red-500 text-red-400 animate-pulse'
              : 'bg-slate-950 border-slate-800 text-amber-400'
          }`}>
            <Clock className="w-5 h-5" />
            <span>{timeLeft}წმ</span>
          </div>
        </div>

        {/* Active Word Card */}
        <div className="my-auto py-8 text-center">
          <div className="bg-gradient-to-b from-amber-950/40 via-slate-900 to-slate-950 border-2 border-amber-500/40 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
            
            {/* Round Score & Streak Counter */}
            <div className="absolute top-4 right-4 flex items-center gap-2">
              {streak >= 2 && (
                <div className="px-2.5 py-1 rounded-full bg-rose-500/20 border border-rose-500/40 text-rose-300 font-black text-xs flex items-center gap-1 animate-bounce">
                  <Flame className="w-3.5 h-3.5 text-rose-400" />
                  <span>{streak}x</span>
                </div>
              )}
              <div className="px-3 py-1 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-300 font-extrabold text-xs">
                ქულა: {aliasRoundScore}
              </div>
            </div>

            {isLastWordMode && (
              <div className="mb-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-600/30 border border-rose-500 text-rose-200 text-xs font-black animate-pulse">
                ⏳ დრო ამოიწურა! ბოლო სიტყვა (ყველას შეუძლია გამოცნობა)
              </div>
            )}

            <div className="text-xs uppercase tracking-widest text-amber-400 font-bold mb-3">
              საახსნელი სიტყვა
            </div>

            {/* Main Word */}
            <div className="text-4xl sm:text-5xl font-black text-white tracking-wide my-4 drop-shadow-md">
              {currentAliasWord?.word || '—'}
            </div>

            {/* Description / Hint */}
            {currentAliasWord?.description && (
              <p className="text-xs text-slate-400 italic max-w-sm mx-auto">
                {currentAliasWord.description}
              </p>
            )}

            {/* Taboo / Forbidden Words */}
            {currentAliasWord?.forbiddenWords && currentAliasWord.forbiddenWords.length > 0 && (
              <div className="mt-4 pt-4 border-t border-slate-800/80">
                <div className="text-[11px] text-red-400 font-bold uppercase tracking-wider mb-2">
                  🚫 აკრძალული სიტყვები (ტაბუ):
                </div>
                <div className="flex flex-wrap justify-center gap-1.5">
                  {currentAliasWord.forbiddenWords.map((word, i) => (
                    <span key={i} className="px-2.5 py-1 rounded-lg bg-red-950/60 border border-red-500/30 text-red-300 font-semibold text-xs">
                      {word}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Action Controls */}
        <div className="grid grid-cols-2 gap-4">
          <button
            id="alias-skip-btn"
            onClick={handleSkip}
            className="py-4 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-rose-300 font-bold rounded-2xl flex items-center justify-center gap-2 text-base transition active:scale-95 cursor-pointer shadow-lg"
          >
            <XCircle className="w-6 h-6 text-rose-400" />
            <span>გამოტოვება (0)</span>
          </button>

          <button
            id="alias-correct-btn"
            onClick={handleCorrect}
            className="py-4 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-black rounded-2xl flex items-center justify-center gap-2 text-base transition active:scale-95 cursor-pointer shadow-lg shadow-emerald-900/40"
          >
            <CheckCircle2 className="w-6 h-6 text-slate-950" />
            <span>გამოიცნო! (+1)</span>
          </button>
        </div>

      </div>
    );
  }

  // Render Round / Game Over Summary
  return (
    <div className="w-full max-w-lg mx-auto p-4 text-white text-center">
      
      {/* Title */}
      <div className="mb-6">
        <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-tr from-amber-500 via-orange-500 to-yellow-400 flex items-center justify-center shadow-lg shadow-amber-900/40 mb-3">
          <Award className="w-8 h-8 text-slate-950" />
        </div>
        <h2 className="text-3xl font-black bg-gradient-to-r from-amber-300 via-yellow-200 to-orange-400 bg-clip-text text-transparent">
          რაუნდი დასრულდა! 🎉
        </h2>
        <p className="text-xs text-slate-400 mt-1">
          {activePlayer?.name}-მა დააგროვა <span className="text-amber-400 font-bold">{aliasRoundScore} ქულა</span> ამ რაუნდში.
        </p>
      </div>

      {/* Words Stats Breakdown */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 mb-6 shadow-xl space-y-4 text-left">
        <div>
          <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4" />
            გამოცნობილი სიტყვები ({aliasCorrectWords.length})
          </h4>
          <div className="flex flex-wrap gap-1.5">
            {aliasCorrectWords.length > 0 ? (
              aliasCorrectWords.map((w, i) => (
                <span key={i} className="px-2.5 py-1 rounded-lg bg-emerald-950/60 border border-emerald-500/30 text-emerald-300 font-semibold text-xs">
                  {w}
                </span>
              ))
            ) : (
              <span className="text-xs text-slate-500 italic">არცერთი სიტყვა</span>
            )}
          </div>
        </div>

        {aliasSkippedWords.length > 0 && (
          <div className="pt-3 border-t border-slate-800">
            <h4 className="text-xs font-bold text-rose-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <XCircle className="w-4 h-4" />
              გამოტოვებული სიტყვები ({aliasSkippedWords.length})
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {aliasSkippedWords.map((w, i) => (
                <span key={i} className="px-2.5 py-1 rounded-lg bg-rose-950/60 border border-rose-500/30 text-rose-300 font-semibold text-xs">
                  {w}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="flex flex-col gap-3">
        <button
          onClick={restartSameGame}
          className="w-full py-4 bg-gradient-to-r from-amber-500 via-orange-500 to-yellow-400 hover:from-amber-400 hover:to-yellow-300 text-slate-950 font-black rounded-2xl shadow-lg shadow-amber-900/40 flex items-center justify-center gap-2 text-base transition active:scale-95 cursor-pointer"
        >
          <span>შემდეგი რაუნდი</span>
          <ArrowRight className="w-5 h-5" />
        </button>

        <button
          onClick={resetToCatalog}
          className="w-full py-3 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold rounded-2xl transition text-xs cursor-pointer"
        >
          მთავარ მენიუში დაბრუნება
        </button>
      </div>

    </div>
  );
};

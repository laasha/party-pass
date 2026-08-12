import React, { useState, useEffect } from 'react';
import { Play, Check, Grid } from 'lucide-react';
import { useGameStore } from '../store/useGameStore';
import { PlayerManager } from './PlayerManager';
import { PassPhoneModal } from './PassPhoneModal';
import { RoleRevealCard } from './RoleRevealCard';
import { triggerVictoryFireworks } from '../utils/confetti';
import { useSoundEffects } from '../hooks/useSoundEffects';
import { GameIcon } from './GameIcons';
import { TimerControl } from './TimerControl';

export const ChameleonGameView: React.FC = () => {
  const {
    gamePhase,
    players,
    config,
    startGame,
    activePlayerIndex,
    nextPassPhoneStep,
    finishRoleReveal,
    chameleonTopic,
    chameleonWord,
    chameleonId,
    votedPlayerId,
    castVote,
    resetToCatalog,
    restartSameGame
  } = useGameStore();

  const { playWin, playAlert } = useSoundEffects();
  const activePlayer = players[activePlayerIndex];
  const votedPlayer = players.find((p) => p.id === votedPlayerId);
  const wasChameleonCaught = votedPlayerId === chameleonId;

  useEffect(() => {
    if (gamePhase === 'GAME_OVER') {
      if (wasChameleonCaught) {
        triggerVictoryFireworks();
        playWin();
      } else {
        playAlert();
      }
    }
  }, [gamePhase, wasChameleonCaught, playWin, playAlert]);

  // Setup Phase
  if (gamePhase === 'SETUP') {
    return (
      <div className="w-full max-w-2xl mx-auto p-4 text-white">
        {/* Title */}
        <div className="text-center mb-6">
          <div className="w-20 h-20 mx-auto rounded-3xl bg-slate-950/80 border border-emerald-500/40 flex items-center justify-center shadow-xl shadow-emerald-900/50 mb-3">
            <GameIcon gameType="CHAMELEON" size="lg" />
          </div>
          <h2 className="text-3xl font-black bg-gradient-to-r from-emerald-300 via-teal-200 to-green-400 bg-clip-text text-transparent">
            ქამელეონი (CHAMELEON) 🦎
          </h2>
          <p className="text-xs text-slate-400 mt-1 max-w-md mx-auto">
            ერთ-ერთმა მოთამაშემ არ იცის საიდუმლო სიტყვა! დაასახელეთ მინიშნებები და იპოვეთ ქამელეონი.
          </p>
        </div>

        {/* Players */}
        <div className="mb-6">
          <PlayerManager />
        </div>

        {/* Start Button */}
        <button
          id="start-chameleon-game-btn"
          onClick={startGame}
          disabled={players.length < 3}
          className={`w-full py-4 font-black rounded-2xl shadow-lg flex items-center justify-center gap-2 text-base transition active:scale-95 ${
            players.length >= 3
              ? 'bg-gradient-to-r from-emerald-500 via-teal-500 to-green-400 hover:from-emerald-400 hover:to-green-300 text-slate-950 shadow-emerald-900/40 cursor-pointer'
              : 'bg-slate-800 text-slate-500 border border-slate-700 cursor-not-allowed'
          }`}
        >
          <Play className="w-5 h-5 fill-current" />
          <span>თამაშის დაწყება</span>
        </button>
      </div>
    );
  }

  // Pass Phone Phase
  if (gamePhase === 'PASS_PHONE' && activePlayer) {
    return (
      <PassPhoneModal
        player={activePlayer}
        onReady={nextPassPhoneStep}
      />
    );
  }

  // Reveal Role Phase
  if (gamePhase === 'REVEAL_ROLE' && activePlayer) {
    return (
      <RoleRevealCard
        player={activePlayer}
        gameType="CHAMELEON"
        chameleonTopic={chameleonTopic}
        onDone={finishRoleReveal}
      />
    );
  }

  // Discussion & Grid Reveal Phase
  if (gamePhase === 'PLAYING' || gamePhase === 'DISCUSSION') {
    return (
      <div className="w-full max-w-xl mx-auto p-4 text-white text-center">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-1 rounded-xl bg-slate-950 border border-emerald-500/40">
              <GameIcon gameType="CHAMELEON" size="sm" />
            </div>
            <span className="text-sm font-bold text-emerald-400">თემა: {chameleonTopic?.topicName}</span>
          </div>
          <button
            onClick={resetToCatalog}
            className="text-xs text-slate-400 hover:text-white px-3 py-1 bg-slate-800 rounded-lg border border-slate-700"
          >
            გამოსვლა
          </button>
        </div>

        {/* 4x4 Word Grid */}
        <div className="bg-slate-900/90 border border-emerald-500/30 rounded-3xl p-4 shadow-xl mb-6">
          <div className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-3 flex items-center justify-center gap-1.5">
            <Grid className="w-4 h-4 text-emerald-400" />
            <span>16 საიდუმლო სიტყვის ბადე</span>
          </div>

          <div className="grid grid-cols-4 gap-2">
            {chameleonTopic?.grid.map((word, idx) => (
              <div
                key={idx}
                className="bg-slate-950 border border-emerald-500/20 hover:border-emerald-500/50 rounded-xl p-2.5 text-center transition flex items-center justify-center min-h-[50px]"
              >
                <span className="text-xs font-bold text-emerald-200 break-words">{word}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 mb-6 text-xs text-slate-300 space-y-1">
          <div className="font-bold text-amber-300">💡 წესები ამ ეტაპზე:</div>
          <div>თითოეულმა მოთამაშემ რიგრიგობით თქვით **1 მინიშნება** თემაზე!</div>
          <div>ქამელეონმა უნდა სცადოს თავის შეფერება ბადის მიხედვით.</div>
        </div>

        {/* Discussion Timer */}
        <div className="mb-6">
          <TimerControl key={`chameleon-timer-${chameleonTopic?.id || 'default'}`} durationSeconds={config.timerDuration || 60} />
        </div>

        {/* Voting Trigger */}
        <button
          onClick={() => castVote('')}
          className="w-full py-4 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-black rounded-2xl shadow-lg shadow-emerald-900/40 text-base transition active:scale-95 cursor-pointer"
        >
          <span>ხმის მიცემის დაწყება 🗳️</span>
        </button>
      </div>
    );
  }

  // Voting Phase
  if (gamePhase === 'VOTING') {
    return (
      <div className="w-full max-w-xl mx-auto p-4 text-white text-center">
        <h2 className="text-2xl font-black text-emerald-300 mb-2">ვის აძლევთ ხმას? 🗳️</h2>
        <p className="text-xs text-slate-400 mb-6">აირჩიეთ მოთამაშე, რომელიც გგონიათ ქამელეონი!</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
          {players.map((p) => (
            <button
              key={p.id}
              onClick={() => castVote(p.id)}
              className="p-4 rounded-2xl bg-slate-900 border border-slate-800 hover:border-emerald-500/50 flex items-center justify-between text-left transition active:scale-95 cursor-pointer"
            >
              <span className="font-bold text-sm text-white">{p.name}</span>
              <Check className="w-5 h-5 text-emerald-400 opacity-0 group-hover:opacity-100" />
            </button>
          ))}
        </div>
      </div>
    );
  }

  // Game Over Phase
  return (
    <div className="w-full max-w-lg mx-auto p-4 text-white text-center">
      <div className="mb-6">
        <div className="w-16 h-16 mx-auto rounded-3xl bg-slate-950 border border-emerald-500/40 flex items-center justify-center shadow-xl mb-3">
          <GameIcon gameType="CHAMELEON" size="lg" />
        </div>
        <h2 className="text-3xl font-black text-emerald-300 mb-1">
          {wasChameleonCaught ? 'ქამელეონი დაიჭირეთ! 🎉' : 'ქამელეონმა მოიგო! 🦎'}
        </h2>
        <p className="text-xs text-slate-400">
          საიდუმლო სიტყვა იყო: <span className="text-emerald-400 font-bold">{chameleonWord}</span>
        </p>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 mb-6 text-xs text-slate-300 space-y-2 text-left">
        <div>
          <span className="text-slate-400 font-semibold">ქამელეონი იყო: </span>
          <span className="font-bold text-amber-300">
            {players.find((p) => p.id === chameleonId)?.name || 'ქამელეონი'}
          </span>
        </div>
        <div>
          <span className="text-slate-400 font-semibold">ხმა მიეცით: </span>
          <span className="font-bold text-white">{votedPlayer?.name || '—'}</span>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <button
          onClick={restartSameGame}
          className="w-full py-4 bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-black rounded-2xl shadow-lg text-base transition active:scale-95 cursor-pointer"
        >
          თავიდან თამაში
        </button>

        <button
          onClick={resetToCatalog}
          className="w-full py-3 bg-slate-800 text-slate-300 font-bold rounded-2xl text-xs cursor-pointer"
        >
          მთავარ მენიუში დაბრუნება
        </button>
      </div>
    </div>
  );
};

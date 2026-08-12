import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Trophy, RotateCcw, Home, Sparkles, Award } from 'lucide-react';
import { useGameStore } from '../store/useGameStore';
import { useSoundEffects } from '../hooks/useSoundEffects';

export const ScoreBoard: React.FC = () => {
  const { players, resetToCatalog, restartSameGame, config } = useGameStore();
  const { playWin } = useSoundEffects();

  useEffect(() => {
    playWin();
    try {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch {
      // safe fallback if confetti context unavailable
    }
  }, [playWin]);

  const sortedPlayers = [...players].sort((a, b) => b.score - a.score);
  const winner = sortedPlayers[0];

  return (
    <div className="w-full max-w-lg mx-auto p-4 text-white text-center">
      
      {/* Trophy Header */}
      <div className="relative mb-6">
        <div className="w-24 h-24 mx-auto rounded-3xl bg-gradient-to-tr from-amber-500 via-yellow-400 to-amber-200 flex items-center justify-center shadow-xl shadow-amber-500/20 text-slate-950 font-extrabold mb-3">
          <Trophy className="w-12 h-12 text-slate-900 animate-bounce" />
        </div>
        <span className="text-xs font-bold uppercase tracking-widest text-amber-400 block mb-1">
          თამაში დასრულდა
        </span>
        <h2 className="text-3xl font-black bg-gradient-to-r from-amber-200 via-yellow-300 to-amber-400 bg-clip-text text-transparent">
          {winner ? `${winner.name} გაიმარჯვა! 🏆` : 'გილოცავთ!'}
        </h2>
      </div>

      {/* Leaderboard Card */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 mb-6 shadow-xl text-left">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
          <Award className="w-4 h-4 text-purple-400" />
          საბოლოო შედეგები ({config.gameType})
        </h3>

        <div className="space-y-2">
          {sortedPlayers.map((p, idx) => (
            <div
              key={p.id}
              className={`flex items-center justify-between p-3 rounded-2xl border transition ${
                idx === 0
                  ? 'bg-amber-950/40 border-amber-500/50 shadow-md shadow-amber-950/30'
                  : 'bg-slate-950/60 border-slate-800'
              }`}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-8 h-8 rounded-xl flex items-center justify-center font-black text-xs ${
                    idx === 0 ? 'bg-amber-400 text-slate-950' : 'bg-slate-800 text-slate-300'
                  }`}
                >
                  {idx + 1}
                </div>
                <div>
                  <span className="font-bold text-sm text-white block">{p.name}</span>
                  {idx === 0 && <span className="text-[10px] text-amber-400 font-semibold">გამარჯვებული</span>}
                </div>
              </div>

              <div className="text-right">
                <span className="text-lg font-black text-amber-300 font-mono">{p.score}</span>
                <span className="text-[10px] text-slate-500 block">ქულა</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-3">
        <button
          id="replay-same-game-btn"
          onClick={restartSameGame}
          className="flex-1 py-3.5 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 font-bold rounded-2xl flex items-center justify-center gap-2 text-sm shadow-lg shadow-purple-900/40 transition active:scale-95"
        >
          <RotateCcw className="w-4 h-4" />
          <span>ხელახლა თამაში</span>
        </button>

        <button
          id="scoreboard-home-btn"
          onClick={resetToCatalog}
          className="py-3.5 px-6 bg-slate-800 hover:bg-slate-700 font-bold rounded-2xl flex items-center justify-center gap-2 text-sm border border-slate-700 transition"
        >
          <Home className="w-4 h-4 text-purple-400" />
          <span>კატალოგი</span>
        </button>
      </div>

    </div>
  );
};

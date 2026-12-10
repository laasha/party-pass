import React, { useState } from 'react';
import { Sparkles, HelpCircle, Flame, RotateCcw, User, ArrowRight } from 'lucide-react';
import { useGameStore } from '../store/useGameStore';
import { PlayerManager } from './PlayerManager';
import { FastStartPresets } from './FastStartPresets';
import { useSoundEffects } from '../hooks/useSoundEffects';
import { GameIcon } from './GameIcons';

interface TruthOrDareViewProps {
  onOpenPunishment?: () => void;
}

export const TruthOrDareView: React.FC<TruthOrDareViewProps> = ({ onOpenPunishment }) => {
  const {
    gamePhase,
    players,
    startGame,
    currentPrompt,
    drawTruthOrDare,
    syncLiveState,
    resetToCatalog
  } = useGameStore();

  const { playFlip, playWrong, vibrate } = useSoundEffects();
  const [spinning, setSpinning] = useState(false);
  const [selectedPlayerIdx, setSelectedPlayerIdx] = useState<number>(0);
  const [roundCount, setRoundCount] = useState(1);

  const heatLevel = roundCount >= 8 ? '🔥 18+ მაქსიმალური სიცხარე' : roundCount >= 4 ? '🌶️ ცხარე რაუნდები' : '😇 გახურება';

  const handlePickRandomPlayer = () => {
    playFlip();
    vibrate([50, 50, 100]);
    setSpinning(true);
    let count = 0;
    const interval = setInterval(() => {
      setSelectedPlayerIdx(Math.floor(Math.random() * players.length));
      count++;
      if (count > 12) {
        clearInterval(interval);
        setSpinning(false);
      }
    }, 100);
  };

  const handleDraw = (type: 'TRUTH' | 'DARE') => {
    playFlip();
    setRoundCount((r) => r + 1);
    drawTruthOrDare(type);
    syncLiveState({ phase: 'TRUTH_OR_DARE', type, player: players[selectedPlayerIdx]?.name, roundCount });
  };

  if (gamePhase === 'SETUP') {
    return (
      <div className="w-full max-w-2xl mx-auto p-4 text-white">
        <div className="text-center mb-6">
          <div className="w-20 h-20 mx-auto rounded-3xl bg-slate-950/80 border border-pink-500/40 flex items-center justify-center shadow-xl shadow-pink-900/50 mb-3">
            <GameIcon gameType="TRUTH_OR_DARE" size="lg" />
          </div>
          <h2 className="text-3xl font-black bg-gradient-to-r from-pink-300 via-rose-200 to-purple-300 bg-clip-text text-transparent">
            სიმართლე თუ მოქმედება 🌶️
          </h2>
          <p className="text-xs text-slate-400 mt-1 max-w-md mx-auto">
            წვეულების კლასიკური თამაში! აირჩიეთ სიმართლის თქმა ან მხიარული მოქმედების შესრულება.
          </p>
        </div>

        <div className="mb-6">
          <FastStartPresets />
          <PlayerManager />
        </div>

        <button
          id="start-tod-btn"
          onClick={startGame}
          disabled={players.length < 2}
          className={`w-full py-4 font-black rounded-2xl shadow-lg flex items-center justify-center gap-2 text-base transition active:scale-95 ${
            players.length >= 2
              ? 'bg-gradient-to-r from-pink-600 via-rose-600 to-purple-600 hover:from-pink-500 hover:to-purple-500 text-white shadow-pink-900/40 cursor-pointer'
              : 'bg-slate-800 text-slate-500 border border-slate-700 cursor-not-allowed'
          }`}
        >
          <Sparkles className="w-5 h-5 fill-current" />
          <span>დაწყება</span>
        </button>
      </div>
    );
  }

  const currentPlayer = players[selectedPlayerIdx] || players[0];

  return (
    <div className="w-full max-w-md mx-auto p-4 text-white text-center flex flex-col justify-between min-h-[75vh]">
      
      {/* Player Selector Banner */}
      <div className="bg-slate-900 border border-slate-800 p-4 rounded-3xl shadow-xl">
        <div className="flex items-center justify-between mb-1">
          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">
            მოთამაშის ჯერია • რაუნდი #{roundCount}
          </span>
          <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-rose-950/70 border border-rose-500/40 text-rose-300">
            {heatLevel}
          </span>
        </div>

        <div className="flex items-center justify-center gap-3 my-1">
          <div 
            className={`w-10 h-10 rounded-2xl flex items-center justify-center font-black text-white text-base shadow-md transition-all ${
              spinning ? 'scale-110 rotate-180' : ''
            }`}
            style={{ backgroundColor: currentPlayer?.avatarColor || '#EC4899' }}
          >
            <User className="w-5 h-5" />
          </div>
          <h3 className="text-2xl font-black text-white">
            {currentPlayer?.name}
          </h3>
        </div>

        {/* Bottle Spinner Visual */}
        <div className="my-3 flex items-center justify-center">
          <div 
            className={`text-4xl transition-all duration-700 ease-out cursor-pointer ${
              spinning ? 'rotate-[720deg] scale-125' : 'hover:scale-110'
            }`}
            onClick={handlePickRandomPlayer}
          >
            🍾
          </div>
        </div>

        <button
          id="pick-random-player-btn"
          onClick={handlePickRandomPlayer}
          disabled={spinning}
          className="mt-1 text-xs font-bold text-pink-400 hover:text-pink-300 flex items-center justify-center gap-1 mx-auto"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>ბოთლის დატრიალება 🍾</span>
        </button>
      </div>

      {/* Choice Buttons or Prompt Card */}
      {!currentPrompt ? (
        <div className="my-auto space-y-4 py-8">
          <h4 className="text-sm font-bold text-slate-300 uppercase tracking-wider mb-2">
            აირჩიე რა გირჩევნია:
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              id="choose-truth-btn"
              onClick={() => handleDraw('TRUTH')}
              className="py-6 bg-gradient-to-br from-indigo-900/80 via-slate-900 to-slate-950 border border-indigo-500/40 hover:border-indigo-400 rounded-3xl p-4 flex flex-col items-center justify-center gap-2 shadow-xl hover:shadow-indigo-900/30 transition active:scale-95 group"
            >
              <HelpCircle className="w-8 h-8 text-indigo-400 group-hover:scale-110 transition" />
              <span className="font-extrabold text-lg text-white">სიმართლე 😇</span>
              <span className="text-[10px] text-slate-400">უპასუხე კითხვას</span>
            </button>

            <button
              id="choose-dare-btn"
              onClick={() => handleDraw('DARE')}
              className="py-6 bg-gradient-to-br from-pink-900/80 via-slate-900 to-slate-950 border border-pink-500/40 hover:border-pink-400 rounded-3xl p-4 flex flex-col items-center justify-center gap-2 shadow-xl hover:shadow-pink-900/30 transition active:scale-95 group"
            >
              <Flame className="w-8 h-8 text-pink-400 group-hover:scale-110 transition" />
              <span className="font-extrabold text-lg text-white">მოქმედება 🌶️</span>
              <span className="text-[10px] text-slate-400">შეასრულე გამოწვევა</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="my-auto py-6">
          <div className={`p-6 rounded-3xl border-2 shadow-2xl relative overflow-hidden ${
            currentPrompt.type === 'TRUTH'
              ? 'bg-gradient-to-b from-indigo-950 via-slate-900 to-slate-950 border-indigo-500/60 shadow-indigo-900/30'
              : 'bg-gradient-to-b from-pink-950 via-slate-900 to-slate-950 border-pink-500/60 shadow-pink-900/30'
          }`}>
            <span className={`text-xs font-extrabold uppercase tracking-widest px-3 py-1 rounded-full border mb-4 inline-block ${
              currentPrompt.type === 'TRUTH'
                ? 'bg-indigo-900/50 border-indigo-700 text-indigo-300'
                : 'bg-pink-900/50 border-pink-700 text-pink-300'
            }`}>
              {currentPrompt.type === 'TRUTH' ? 'სიმართლე 😇' : 'მოქმედება 🌶️'}
            </span>

            <p className="text-xl sm:text-2xl font-black text-white leading-snug my-4">
              "{currentPrompt.text}"
            </p>

            <div className="mt-4 flex flex-col sm:flex-row gap-2 justify-center">
              <button
                id="next-tod-prompt-btn"
                onClick={() => {
                  useGameStore.setState({ currentPrompt: null });
                  handlePickRandomPlayer();
                }}
                className="py-3 px-6 bg-purple-600 hover:bg-purple-500 text-white font-extrabold rounded-2xl flex items-center justify-center gap-2 shadow-lg transition active:scale-95 cursor-pointer"
              >
                <span>შემდეგი მოთამაშე</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                id="forfeit-tod-prompt-btn"
                onClick={() => {
                  playWrong();
                  if (currentPlayer) {
                    useGameStore.setState((state) => ({
                      players: state.players.map((p) =>
                        p.id === currentPlayer.id ? { ...p, score: p.score + 1 } : p
                      )
                    }));
                  }
                  useGameStore.setState({ currentPrompt: null });
                  if (onOpenPunishment) {
                    onOpenPunishment();
                  } else {
                    handlePickRandomPlayer();
                  }
                }}
                className="py-3 px-4 bg-amber-950/60 hover:bg-amber-900/80 border border-amber-600/50 text-amber-300 font-extrabold rounded-2xl flex items-center justify-center gap-1.5 transition active:scale-95 cursor-pointer text-xs"
              >
                <span>🎯 უარის თქმა (სასჯელის რულეტკა!)</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Catalog Button */}
      <button
        id="tod-home-btn"
        onClick={resetToCatalog}
        className="py-3 px-6 bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white text-xs font-bold rounded-2xl border border-slate-800 transition mx-auto"
      >
        მთავარზე დაბრუნება
      </button>

    </div>
  );
};

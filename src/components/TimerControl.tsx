import React from 'react';
import { Play, Pause, RotateCcw, Plus, Clock } from 'lucide-react';
import { useTimer } from '../hooks/useTimer';

interface TimerControlProps {
  durationSeconds: number;
  onTimeUp?: () => void;
  autoStart?: boolean;
}

export const TimerControl: React.FC<TimerControlProps> = ({
  durationSeconds,
  onTimeUp,
  autoStart = true
}) => {
  const { timeLeft, isRunning, startTimer, pauseTimer, resetTimer, addTime, progress } = useTimer({
    initialSeconds: durationSeconds,
    onTimeUp,
    autoStart
  });

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const formattedTime = `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-lg text-white flex flex-col items-center max-w-sm w-full mx-auto">
      
      {/* Timer Header */}
      <div className="flex items-center gap-2 text-xs font-semibold text-slate-400 mb-2">
        <Clock className="w-4 h-4 text-purple-400" />
        <span>რაუნდის ტაიმერი</span>
      </div>

      {/* Big Digital Display */}
      <div className="relative my-2 flex items-center justify-center">
        <div className={`text-5xl font-black tracking-tight font-mono transition-colors ${
          timeLeft <= 10 ? 'text-red-500 animate-pulse' : 'text-white'
        }`}>
          {formattedTime}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-slate-800 h-2.5 rounded-full overflow-hidden my-3 border border-slate-700/50">
        <div
          className={`h-full transition-all duration-1000 ${
            timeLeft <= 10 ? 'bg-red-500' : 'bg-gradient-to-r from-purple-500 to-indigo-500'
          }`}
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Action Buttons */}
      <div className="flex items-center justify-center gap-2 mt-1">
        {isRunning ? (
          <button
            id="timer-pause-btn"
            onClick={pauseTimer}
            className="p-2.5 bg-amber-600/20 hover:bg-amber-600/30 text-amber-300 border border-amber-500/30 rounded-xl transition flex items-center gap-1.5 text-xs font-bold"
          >
            <Pause className="w-4 h-4" />
            <span>პაუზა</span>
          </button>
        ) : (
          <button
            id="timer-start-btn"
            onClick={() => startTimer()}
            className="p-2.5 bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/30 rounded-xl transition flex items-center gap-1.5 text-xs font-bold"
          >
            <Play className="w-4 h-4" />
            <span>დაწყება</span>
          </button>
        )}

        <button
          id="timer-add-10s-btn"
          onClick={() => addTime(10)}
          className="p-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 rounded-xl transition flex items-center gap-1 text-xs font-semibold"
          title="+10 წამი"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>10წმ</span>
        </button>

        <button
          id="timer-reset-btn"
          onClick={() => resetTimer()}
          className="p-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 rounded-xl transition"
          title="თავიდან"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
};

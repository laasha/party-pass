import React, { useState, useEffect } from 'react';
import { RotateCcw, X, Play, Sparkles } from 'lucide-react';
import { useGameStore } from '../store/useGameStore';
import { useI18nStore } from '../store/useI18nStore';
import { GameType } from '../types';

export const SessionRecoveryBanner: React.FC = () => {
  const { gamePhase, config } = useGameStore();
  const { t } = useI18nStore();
  const [savedSession, setSavedSession] = useState<{ gameType: string; phase: string } | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem('party_pass_active_session');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.gameType && parsed.phase && parsed.phase !== 'CATALOG') {
          setSavedSession({ gameType: parsed.gameType, phase: parsed.phase });
        }
      }
    } catch {
      // Ignore
    }
  }, []);

  // Save active session state to localStorage on state change
  useEffect(() => {
    if (gamePhase !== 'CATALOG') {
      try {
        localStorage.setItem(
          'party_pass_active_session',
          JSON.stringify({ gameType: config.gameType, phase: gamePhase })
        );
      } catch {
        // Ignore
      }
    }
  }, [gamePhase, config.gameType]);

  if (!savedSession || gamePhase !== 'CATALOG') return null;

  const handleResume = () => {
    useGameStore.setState({ gamePhase: savedSession.phase as any });
    setSavedSession(null);
  };

  const handleDismiss = () => {
    localStorage.removeItem('party_pass_active_session');
    setSavedSession(null);
  };

  return (
    <div className="w-full bg-gradient-to-r from-purple-900 via-slate-900 to-indigo-900 border-b border-purple-500/40 text-white px-4 py-2.5 shadow-lg animate-in slide-in-from-top duration-300">
      <div className="max-w-4xl mx-auto flex items-center justify-between gap-3 text-xs">
        
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping shrink-0" />
          <span className="font-bold text-amber-300">
            🔄 {t.ui.resumeTitle}{' '}
            <span className="text-white font-black">
              {t.games[savedSession.gameType as GameType]?.title || savedSession.gameType}
            </span>
          </span>
          <span className="text-slate-400 hidden sm:inline">• {t.ui.resumeQuestion}</span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={handleResume}
            className="px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black flex items-center gap-1.5 shadow-md transition active:scale-95 cursor-pointer"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>{t.ui.resumeBtn}</span>
          </button>

          <button
            onClick={handleDismiss}
            className="p-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition cursor-pointer"
            title="გაუქმება"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};

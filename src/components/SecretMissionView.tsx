import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Eye, EyeOff, ArrowRight, Home, ShieldAlert, CheckCircle2, XCircle, Trophy } from 'lucide-react';
import { SECRET_MISSIONS, SecretMission } from '../data/secretMissions';
import { EN_SECRET_MISSIONS } from '../data/englishDecks';
import { useGameStore } from '../store/useGameStore';
import { useI18nStore } from '../store/useI18nStore';
import { useSoundEffects } from '../hooks/useSoundEffects';
import { PlayerManager } from './PlayerManager';
import { GameIcon } from './GameIcons';
import { triggerConfetti } from '../utils/confetti';
import { buildSmartDeck, markDeckItemSeen, personalizePrompt, recordCategorySignal } from '../utils/smartDeck';

export const SecretMissionView: React.FC = () => {
  const { resetToCatalog, players, addScore, syncLiveState } = useGameStore();
  const { lang } = useI18nStore();
  const { playFlip, playCorrect, playWrong, vibrate } = useSoundEffects();
  const [deck, setDeck] = useState<SecretMission[]>(() => {
    const source = lang === 'ka' ? SECRET_MISSIONS : EN_SECRET_MISSIONS;
    return buildSmartDeck(`secret_mission_${lang}`, source, (m) => m.id, (m) => m.difficulty);
  });

  React.useEffect(() => {
    const source = lang === 'ka' ? SECRET_MISSIONS : EN_SECRET_MISSIONS;
    setDeck(buildSmartDeck(`secret_mission_${lang}`, source, (m) => m.id, (m) => m.difficulty));
  }, [lang]);
  const [activePlayerIdx, setActivePlayerIdx] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [missionStatus, setMissionStatus] = useState<Record<string, 'ACTIVE' | 'COMPLETED' | 'BUSTED'>>({});
  const [showTracker, setShowTracker] = useState(false);

  const currentPlayer = players[activePlayerIdx] || players[0];
  const mission: SecretMission = deck[activePlayerIdx % (deck.length || 1)] || SECRET_MISSIONS[0];
  const personalizedMissionText = React.useMemo(
    () => personalizePrompt(mission.missionText, players, currentPlayer?.name),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [mission.id, activePlayerIdx]
  );

  const handleNextPlayer = () => {
    playFlip();
    vibrate(30);
    setRevealed(false);
    const nextIdx = (activePlayerIdx + 1) % Math.max(players.length, 1);
    setActivePlayerIdx(nextIdx);
    syncLiveState({ phase: 'SECRET_MISSION', playerName: players[nextIdx]?.name });
  };

  const handleMarkStatus = (playerId: string, status: 'COMPLETED' | 'BUSTED') => {
    if (missionStatus[playerId] === status) return;
    setMissionStatus((prev) => ({ ...prev, [playerId]: status }));
    if (status === 'COMPLETED') {
      playCorrect();
      triggerConfetti();
      addScore(playerId, 3);
    } else {
      playWrong();
    }
    syncLiveState({ phase: 'MISSION_UPDATE', playerId, status });
  };

  return (
    <div className="w-full max-w-md mx-auto p-4 text-white text-center flex flex-col justify-between min-h-[80vh]">
      
      {/* Header */}
      <div>
        <div className="w-16 h-16 mx-auto rounded-3xl bg-slate-950/80 border border-indigo-500/50 flex items-center justify-center shadow-xl shadow-indigo-900/50 mb-2">
          <GameIcon gameType="SECRET_MISSION" size="md" />
        </div>
        <h2 className="text-2xl font-black bg-gradient-to-r from-purple-300 via-indigo-200 to-blue-300 bg-clip-text text-transparent">
          საიდუმლო მისია 🕵️
        </h2>
        <p className="text-xs text-slate-400 mt-1">
          თითოეული მოთამაშე ფარულად ნახულობს თავის მისიას! არავის აჩვენოთ!
        </p>
      </div>

      {/* Player Manager Controls inside Secret Mission */}
      <div className="my-3 text-left">
        <PlayerManager />
      </div>

      {/* Main Card */}
      <div className="my-auto py-6">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-3 mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div 
              className="w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs text-white"
              style={{ backgroundColor: currentPlayer?.avatarColor || '#8B5CF6' }}
            >
              {currentPlayer?.name ? currentPlayer.name.charAt(0) : '👤'}
            </div>
            <span className="text-sm font-extrabold text-white">
              {currentPlayer?.name || 'მოთამაშე 1'}
            </span>
          </div>
          <span className="text-[10px] font-bold text-purple-400 bg-purple-950/60 border border-purple-800 px-2.5 py-1 rounded-full uppercase">
            ფარული მისია
          </span>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activePlayerIdx + (revealed ? 'rev' : 'hid')}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="w-full bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 border-2 border-purple-500/40 rounded-3xl p-6 sm:p-8 flex flex-col items-center justify-between min-h-[280px] shadow-2xl relative overflow-hidden"
          >
            {revealed ? (
              <div className="space-y-4 my-auto">
                <span className="px-3.5 py-1 rounded-full text-[10px] font-black tracking-widest uppercase border bg-purple-950/60 border-purple-800 text-purple-300">
                  🔒 შენი საიდუმლო დავალება:
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-white leading-snug tracking-tight">
                  "{personalizedMissionText}"
                </h2>
                <p className="text-xs text-slate-400">
                  შეასრულე ეს მისია შეუმჩნევლად წვეულების განმავლობაში!
                </p>
              </div>
            ) : (
              <div className="space-y-4 my-auto">
                <ShieldAlert className="w-12 h-12 text-purple-400 mx-auto animate-pulse" />
                <h3 className="text-lg font-black text-white">
                  გადაეცით ტელეფონი {currentPlayer?.name || 'მოთამაშეს'}!
                </h3>
                <p className="text-xs text-slate-400">
                  მხოლოდ შენ დააჭირე ღილაკს, რომ სხვამ არ დაინახოს შენი მისია.
                </p>
              </div>
            )}

            <button
              id="reveal-secret-mission-btn"
              onClick={() => {
                playFlip();
                vibrate(40);
                if (!revealed && mission?.id) {
                  markDeckItemSeen('secret_mission', mission.id);
                  recordCategorySignal('secret_mission', mission.difficulty, 1);
                }
                setRevealed(!revealed);
              }}
              className="mt-4 py-3 px-6 bg-purple-600 hover:bg-purple-500 text-white font-extrabold rounded-2xl flex items-center gap-2 mx-auto shadow-lg transition active:scale-95 cursor-pointer"
            >
              {revealed ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              <span>{revealed ? 'მისია დამალე 🔒' : 'მისიის ნახვა 👁️'}</span>
            </button>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Footer Controls */}
      <div className="space-y-3">
        <button
          id="next-secret-mission-player-btn"
          onClick={handleNextPlayer}
          className="w-full py-4 bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-black rounded-2xl shadow-lg shadow-purple-900/40 flex items-center justify-center gap-2 text-base transition active:scale-95 cursor-pointer"
        >
          <span>შემდეგი მოთამაშე</span>
          <ArrowRight className="w-5 h-5" />
        </button>

        {/* Mission Status Tracker Toggle */}
        <button
          type="button"
          onClick={() => setShowTracker((s) => !s)}
          className="w-full py-2.5 px-4 bg-indigo-950/60 hover:bg-indigo-900/60 border border-indigo-500/40 rounded-2xl text-xs font-bold text-indigo-300 flex items-center justify-center gap-2 cursor-pointer"
        >
          <Trophy className="w-4 h-4 text-amber-400" />
          <span>{showTracker ? 'მისიების ტრეკერის დამალვა' : 'მისიების შედეგების დაფიქსირება (საღამოს ბოლოს)'}</span>
        </button>

        {showTracker && players.length > 0 && (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-3 space-y-2 text-left">
            {players.map((p) => {
              const st = missionStatus[p.id];
              return (
                <div key={p.id} className="flex items-center justify-between gap-2 bg-slate-950/80 px-3 py-2 rounded-xl border border-slate-800">
                  <span className="text-xs font-bold text-white truncate">{p.name}</span>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleMarkStatus(p.id, 'COMPLETED')}
                      className={`px-2 py-1 rounded-lg text-[10px] font-bold flex items-center gap-1 cursor-pointer border ${
                        st === 'COMPLETED'
                          ? 'bg-emerald-600 text-white border-emerald-400'
                          : 'bg-slate-900 text-emerald-400 border-emerald-500/30 hover:bg-emerald-950'
                      }`}
                    >
                      <CheckCircle2 className="w-3 h-3" />
                      <span>+3</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleMarkStatus(p.id, 'BUSTED')}
                      className={`px-2 py-1 rounded-lg text-[10px] font-bold flex items-center gap-1 cursor-pointer border ${
                        st === 'BUSTED'
                          ? 'bg-red-600 text-white border-red-400'
                          : 'bg-slate-900 text-red-400 border-red-500/30 hover:bg-red-950'
                      }`}
                    >
                      <XCircle className="w-3 h-3" />
                      <span>ჩავარდა</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <button
          id="secret-mission-home-btn"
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

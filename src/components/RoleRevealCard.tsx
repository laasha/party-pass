import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Eye, EyeOff, MapPin, UserCheck, ShieldAlert, CheckCircle2, Lock, ShieldCheck } from 'lucide-react';
import { Player, ImposterLocation, ChameleonTopic, GameType } from '../types';
import { useSoundEffects } from '../hooks/useSoundEffects';
import { useGameStore } from '../store/useGameStore';
import { Haptics } from '../utils/haptics';

interface RoleRevealCardProps {
  player: Player;
  gameType: GameType;
  location?: ImposterLocation | null;
  chameleonTopic?: ChameleonTopic | null;
  onDone: () => void;
}

export const RoleRevealCard: React.FC<RoleRevealCardProps> = ({
  player,
  gameType,
  location,
  chameleonTopic,
  onDone
}) => {
  const [isRevealed, setIsRevealed] = useState(false);
  const [hasSeenRole, setHasSeenRole] = useState(false);
  const { playFlip, vibrate } = useSoundEffects();
  const { joinedRoomCode, players, activePlayerIndex } = useGameStore();
  const isLastPlayer = players.length > 0 && activePlayerIndex + 1 >= players.length;

  const handleRevealStart = () => {
    playFlip();
    vibrate(40);
    Haptics.revealRole();
    setIsRevealed(true);
    setHasSeenRole(true);
  };

  const handleRevealEnd = () => {
    setIsRevealed(false);
  };

  const [forcePrivacy, setForcePrivacy] = useState(false);
  const isImposter = player.isImposter;
  const isChameleon = player.isChameleon;

  // If host is hosting a multi-phone room OR privacy mode is toggled on
  if ((joinedRoomCode || forcePrivacy) && !isRevealed) {
    return (
      <div className="w-full max-w-md mx-auto p-6 bg-slate-900 border border-purple-500/40 rounded-3xl text-center text-white shadow-2xl space-y-5">
        <div className="w-16 h-16 mx-auto rounded-2xl bg-purple-600/30 border border-purple-500/50 flex items-center justify-center text-purple-300 mb-2">
          <ShieldCheck className="w-8 h-8 text-emerald-400" />
        </div>
        <div>
          <span className="text-xs font-black text-amber-300 uppercase tracking-widest block mb-1">
            🔒 FAIR-PLAY / PRIVACY MODE
          </span>
          <h2 className="text-2xl font-black">როლები გაგზავნილია! 📲</h2>
          <p className="text-xs text-slate-300 mt-2 leading-relaxed">
            {joinedRoomCode
              ? 'ყველა მოთამაშემ თავის ტელეფონზე მიიღო საიდუმლო როლი და ლოკაცია. ჰოსტის ეკრანი დაცულია Spoilers-ისგან!'
              : 'ფარული რეჟიმი ჩართულია: ბარათი დაფარულია უნებლიე თვალის შევლებისგან!'}
          </p>
        </div>

        {/* PRIVACY TOGGLE BUTTON */}
        <button
          onClick={() => setForcePrivacy(!forcePrivacy)}
          className="px-4 py-2 rounded-2xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-amber-300 font-bold text-xs flex items-center justify-center gap-2 mx-auto transition active:scale-95 cursor-pointer"
        >
          <Eye className="w-4 h-4 text-amber-400" />
          <span>{forcePrivacy ? '👁️ ბარათის გამოჩენა (Show Card)' : '🔒 ფარული რეჟიმი (Hide Card)'}</span>
        </button>

        <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 text-left text-xs space-y-2">
          <div className="font-bold text-slate-300 flex items-center gap-2">
            <UserCheck className="w-4 h-4 text-emerald-400" />
            <span>სუფრაზე მყოფი მოთამაშეები ({players.length}):</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {players.map((p) => (
              <span key={p.id} className="px-2.5 py-1 bg-slate-900 text-purple-300 rounded-xl font-extrabold border border-purple-500/30">
                {p.name}
              </span>
            ))}
          </div>
        </div>

        <button
          onClick={onDone}
          className="w-full py-4 bg-gradient-to-r from-purple-600 via-indigo-600 to-amber-500 hover:from-purple-500 hover:to-amber-400 text-slate-950 font-black rounded-2xl shadow-lg transition active:scale-95 text-base cursor-pointer"
        >
          🗣️ განხილვის დაწყება
        </button>
      </div>
    );
  }

  return (
    <div className="w-full max-w-md mx-auto p-4 flex flex-col items-center">
      
      {/* Player header banner */}
      <div className="flex items-center justify-between bg-slate-900 border border-slate-800 rounded-2xl px-5 py-3 mb-4 w-full shadow-md">
        <div className="flex items-center gap-3">
          <div 
            className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-white shadow-sm"
            style={{ backgroundColor: player.avatarColor || '#8B5CF6' }}
          >
            {player.name.charAt(0)}
          </div>
          <div>
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest block">
              მიმდინარე მოთამაშე
            </span>
            <h3 className="text-lg font-extrabold text-white">{player.name}</h3>
          </div>
        </div>

        <span className="text-[10px] font-extrabold px-2.5 py-1 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-800 flex items-center gap-1">
          <ShieldCheck className="w-3 h-3 text-emerald-400" />
          Anti-Peeking 🛡️
        </span>
      </div>

      {/* Main Secret Card (Hold to Reveal) */}
      <div className="w-full aspect-[4/5] relative perspective-1000 mb-6 select-none">
        <motion.div
          onMouseDown={handleRevealStart}
          onMouseUp={handleRevealEnd}
          onMouseLeave={handleRevealEnd}
          onTouchStart={handleRevealStart}
          onTouchEnd={handleRevealEnd}
          className={`w-full h-full rounded-3xl cursor-pointer p-6 flex flex-col items-center justify-between border shadow-2xl transition-all ${
            isRevealed
              ? isImposter
                ? 'bg-gradient-to-b from-red-950 via-slate-900 to-slate-950 border-red-600/60 shadow-red-900/30'
                : isChameleon
                ? 'bg-gradient-to-b from-amber-950 via-slate-900 to-slate-950 border-amber-600/60 shadow-amber-900/30'
                : 'bg-gradient-to-b from-indigo-950 via-slate-900 to-slate-950 border-indigo-500/50 shadow-indigo-900/30'
              : 'bg-slate-900/90 border-slate-700/80 hover:border-slate-600'
          }`}
        >
          {/* Top Info */}
          <div className="w-full flex justify-between items-center text-xs text-slate-400">
            <span className="font-semibold tracking-wider uppercase flex items-center gap-1">
              <Lock className="w-3.5 h-3.5 text-purple-400" />
              საიდუმლო ბარათი
            </span>
            <span className="text-amber-300 font-bold text-[11px]">
              {isRevealed ? '👀 ხედავთ როლს' : '👇 დააჭირეთ თითი სანახავად'}
            </span>
          </div>

          {/* Card Body */}
          <AnimatePresence mode="wait">
            {!isRevealed ? (
              <motion.div
                key="hidden"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="my-auto flex flex-col items-center text-center p-4"
              >
                <div className="w-20 h-20 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center mb-4 shadow-inner">
                  <EyeOff className="w-10 h-10 text-amber-400 animate-pulse" />
                </div>
                <h4 className="text-xl font-bold text-slate-200 mb-1">ბარათი დაფარულია 🛡️</h4>
                <p className="text-xs text-amber-300 font-bold max-w-xs bg-amber-950/40 border border-amber-800/40 px-3 py-2 rounded-xl mt-1">
                  დააჭირეთ თითი ბარათზე, რომ იხილოთ შენი როლი!
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="revealed"
                initial={{ opacity: 0, rotateY: 90 }}
                animate={{ opacity: 1, rotateY: 0 }}
                exit={{ opacity: 0, rotateY: -90 }}
                transition={{ duration: 0.15 }}
                className="my-auto flex flex-col items-center text-center w-full"
              >
                {gameType === 'IMPOSTER' && (
                  <>
                    {isImposter ? (
                      <div className="flex flex-col items-center">
                        <div className="w-24 h-24 rounded-3xl bg-red-600/20 border border-red-500/40 flex items-center justify-center mb-4 shadow-lg shadow-red-900/40">
                          <ShieldAlert className="w-12 h-12 text-red-500 animate-bounce" />
                        </div>
                        <span className="text-xs font-bold uppercase tracking-widest text-red-400 mb-1">
                          ყურადღება!
                        </span>
                        <h2 className="text-3xl font-black text-red-400 mb-2">
                          შენ ხარ იმპოსტერი! 🕵️
                        </h2>
                        <p className="text-xs text-slate-300 max-w-xs leading-relaxed bg-red-950/40 border border-red-900/50 p-3 rounded-xl">
                          შენ არ იცი ლოკაცია! მოუსმინე სხვებს, ეცადე თავი არ გაიცე და გამოიცნო სადა ხართ.
                        </p>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center">
                        <div className="w-20 h-20 rounded-3xl bg-indigo-600/20 border border-indigo-500/40 flex items-center justify-center mb-3 shadow-lg shadow-indigo-900/40">
                          <MapPin className="w-10 h-10 text-indigo-400" />
                        </div>
                        
                        <span className="text-xs font-bold uppercase tracking-widest text-indigo-300 mb-1">
                          ლოკაცია
                        </span>
                        <h2 className="text-2xl font-black text-white mb-4">
                          {location?.location}
                        </h2>

                        <div className="w-full bg-slate-900/90 border border-slate-700/80 p-3.5 rounded-2xl">
                          <span className="text-[11px] text-slate-400 font-bold uppercase tracking-wider block mb-0.5">
                            შენი როლი
                          </span>
                          <span className="text-xl font-extrabold text-amber-300">
                            {player.role}
                          </span>
                        </div>
                      </div>
                    )}
                  </>
                )}

                {gameType === 'CHAMELEON' && (
                  <>
                    {isChameleon ? (
                      <div className="flex flex-col items-center">
                        <div className="w-24 h-24 rounded-3xl bg-amber-600/20 border border-amber-500/40 flex items-center justify-center mb-4 shadow-lg shadow-amber-900/40">
                          <span className="text-5xl">🦎</span>
                        </div>
                        <span className="text-xs font-bold uppercase tracking-widest text-amber-400 mb-1">
                          საიდუმლო
                        </span>
                        <h2 className="text-3xl font-black text-amber-400 mb-2">
                          შენ ხარ ქამელეონი!
                        </h2>
                        <p className="text-xs text-slate-300 max-w-xs leading-relaxed bg-amber-950/40 border border-amber-900/50 p-3 rounded-xl">
                          თემა: <strong className="text-amber-200">{chameleonTopic?.topicName}</strong>. შენ არ იცი კონკრეტული სიტყვა! მოუსმინე სხვების მინიშნებებს.
                        </p>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center">
                        <span className="text-xs font-bold uppercase tracking-widest text-emerald-400 mb-1">
                          თემა: {chameleonTopic?.topicName}
                        </span>
                        <span className="text-xs text-slate-400 mb-3">საიდუმლო სიტყვა</span>
                        <h2 className="text-3xl font-black text-emerald-300 bg-emerald-950/40 border border-emerald-800/60 px-6 py-4 rounded-2xl mb-2">
                          {player.role}
                        </h2>
                        <p className="text-xs text-slate-400">
                          დაასახელე 1 მინიშნება, ისე რომ ქამელეონმა პირდაპირ ვერ გამოიცნოს!
                        </p>
                      </div>
                    )}
                  </>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Bottom Hint Action */}
          <div className="w-full flex items-center justify-center gap-2 text-xs font-medium text-slate-400">
            {isRevealed ? (
              <>
                <Eye className="w-4 h-4 text-purple-400" />
                <span>თითის აშვებით ბარათი დაიფარება</span>
              </>
            ) : (
              <>
                <EyeOff className="w-4 h-4 text-amber-400" />
                <span>დააჭირეთ თითი სანახავად</span>
              </>
            )}
          </div>
        </motion.div>
      </div>

      {/* Done Button */}
      {hasSeenRole && (
        <button
          id="finish-role-reveal-btn"
          onClick={onDone}
          className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold rounded-2xl shadow-lg shadow-emerald-900/30 flex items-center justify-center gap-2 text-base transition active:scale-95 cursor-pointer"
        >
          <CheckCircle2 className="w-5 h-5" />
          <span>{isLastPlayer ? 'განხილვის დაწყება 🗣️' : 'გავიგე, შემდეგი მოთამაშე'}</span>
        </button>
      )}
    </div>
  );
};

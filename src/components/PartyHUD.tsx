import React, { useState, useEffect } from 'react';
import { Bot, Sparkles, Flame, Volume2, VolumeX, Tv, QrCode, Wine, Trophy, PlusCircle, Heart, Laugh, Clapperboard, Zap } from 'lucide-react';
import { aiHostEngine } from '../utils/aiHostEngine';
import { useI18nStore } from '../store/useI18nStore';
import { useGameStore } from '../store/useGameStore';

interface PartyHUDProps {
  onOpenPunishment: () => void;
  onOpenTVHost: () => void;
  onOpenMultiPhoneRoom: () => void;
  onOpenAwards: () => void;
  onOpenCustomWords: () => void;
}

const REACTION_EMOJIS = ['❤️', '🔥', '😂', '👏', '🍷', '💣'];

export const PartyHUD: React.FC<PartyHUDProps> = ({
  onOpenPunishment,
  onOpenTVHost,
  onOpenMultiPhoneRoom,
  onOpenAwards,
  onOpenCustomWords,
}) => {
  const { t, lang } = useI18nStore();
  const { liveReactions, sendLiveReaction, isFinalRound, toggleFinalRoundMultiplier } = useGameStore();
  const [commentary, setCommentary] = useState<string>(t.aiHostGreeting);

  useEffect(() => {
    setCommentary(t.aiHostGreeting);
  }, [t.aiHostGreeting]);
  const [isMuted, setIsMuted] = useState<boolean>(aiHostEngine.getMuteState());
  const [isOrbExpanded, setIsOrbExpanded] = useState<boolean>(false);
  const [showReactionsBar, setShowReactionsBar] = useState<boolean>(false);

  const handleOrbClick = () => {
    const roastText = aiHostEngine.getRandomRoast();
    setCommentary(roastText);
    aiHostEngine.speak(roastText, lang);
    setIsOrbExpanded(true);
    setTimeout(() => setIsOrbExpanded(false), 4000);
  };

  const handleToggleMute = () => {
    const muted = aiHostEngine.toggleMute();
    setIsMuted(muted);
  };

  return (
    <div className="fixed bottom-[calc(0.5rem+env(safe-area-inset-bottom,0px))] left-1/2 -translate-x-1/2 z-30 w-[95%] max-w-lg">
      
      {/* Floating Animated Emojis Stream */}
      <div className="absolute -top-14 left-0 right-0 pointer-events-none flex justify-around overflow-hidden h-14 z-40">
        {liveReactions.slice(-6).map((rx) => (
          <span
            key={rx.id}
            className="text-2xl animate-bounce duration-1000 drop-shadow-lg opacity-90"
          >
            {rx.emoji}
          </span>
        ))}
      </div>

      {/* Expanded Quick Reactions Toolbar */}
      {showReactionsBar && (
        <div className="mb-2 p-2 bg-slate-900/95 backdrop-blur-xl border border-purple-500/40 rounded-2xl flex items-center justify-around shadow-2xl animate-fade-in">
          {REACTION_EMOJIS.map((emoji) => (
            <button
              key={emoji}
              onClick={() => {
                sendLiveReaction(emoji);
                setShowReactionsBar(false);
              }}
              className="text-xl p-2 hover:scale-125 transition active:scale-95 cursor-pointer"
            >
              {emoji}
            </button>
          ))}
        </div>
      )}

      <div className="relative bg-slate-900/90 backdrop-blur-xl border border-purple-500/30 rounded-3xl p-2.5 shadow-2xl shadow-purple-950/80 flex items-center justify-between gap-2">
        
        {/* Dynamic AI Host Orb & Live Speech Bubble */}
        <div className="flex items-center gap-2 overflow-hidden flex-1">
          <button
            onClick={handleOrbClick}
            className={`relative flex-shrink-0 w-11 h-11 rounded-2xl bg-gradient-to-tr from-amber-400 via-pink-500 to-purple-600 p-0.5 shadow-lg shadow-purple-500/40 transition-transform active:scale-90 cursor-pointer ${
              isOrbExpanded ? 'scale-110 ring-4 ring-amber-400/50' : ''
            }`}
            title="AI Party Master Roast"
          >
            <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center relative overflow-hidden">
              <Bot className="w-6 h-6 text-amber-400 animate-pulse" />
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-emerald-400 ring-2 ring-slate-950" />
            </div>
          </button>

          <div
            onClick={handleOrbClick}
            className="cursor-pointer overflow-hidden truncate flex-1 min-w-0"
          >
            <div className="flex items-center gap-1.5 min-w-0">
              <span className="text-[9px] font-black tracking-wider text-amber-400 uppercase flex items-center gap-1 truncate">
                <Sparkles className="w-3 h-3 shrink-0" />
                <span className="hidden sm:inline">{t.aiHostTitle}</span>
                <span className="sm:hidden">AI HOST</span>
              </span>
              {isFinalRound && (
                <span className="text-[9px] font-black px-1.5 py-0.2 rounded bg-amber-400 text-slate-950 animate-pulse">
                  2X FINAL
                </span>
              )}
            </div>
            <p className="text-xs font-bold text-slate-200 truncate italic">
              "{commentary}"
            </p>
          </div>
        </div>

        {/* Action Controls Dock */}
        <div className="flex items-center gap-1.5 flex-shrink-0">
          {/* Reaction Burst Button */}
          <button
            onClick={() => setShowReactionsBar(!showReactionsBar)}
            className="p-2.5 rounded-2xl bg-gradient-to-tr from-amber-500/20 to-purple-500/20 hover:bg-slate-800 text-amber-300 border border-amber-500/30 transition active:scale-95 cursor-pointer"
            title="ცოცხალი რეაქციის გაშვება 🔥"
          >
            <Zap className="w-4 h-4 text-amber-400 animate-bounce" />
          </button>

          {/* Feast / Punishment Wheel Button */}
          <button
            onClick={onOpenPunishment}
            className="p-2.5 rounded-2xl bg-gradient-to-tr from-rose-900/80 to-purple-900/80 hover:from-rose-800 hover:to-purple-800 text-rose-300 border border-rose-500/30 transition active:scale-95 cursor-pointer"
            title="სუფრის ჯარიმები & რულეტკა 🍷"
          >
            <Wine className="w-4 h-4 text-rose-400" />
          </button>

          {/* Smart TV Host Mode */}
          <button
            onClick={onOpenTVHost}
            className="p-2.5 rounded-2xl bg-slate-800/90 hover:bg-slate-700 text-indigo-300 border border-slate-700 transition active:scale-95 cursor-pointer hidden sm:flex"
            title="Smart TV Host 📺"
          >
            <Tv className="w-4 h-4 text-indigo-400" />
          </button>

          {/* Multi-Phone Room QR */}
          <button
            onClick={onOpenMultiPhoneRoom}
            className="p-2.5 rounded-2xl bg-slate-800/90 hover:bg-slate-700 text-amber-300 border border-slate-700 transition active:scale-95 cursor-pointer"
            title="ოთახის QR 🚪"
          >
            <QrCode className="w-4 h-4 text-amber-400" />
          </button>

          {/* Post-Game Awards */}
          <button
            onClick={onOpenAwards}
            className="p-2.5 rounded-2xl bg-slate-800/90 hover:bg-slate-700 text-amber-300 border border-slate-700 transition active:scale-95 cursor-pointer"
            title="დაჯილდოება & პედესტალი 🏆"
          >
            <Trophy className="w-4 h-4 text-amber-400" />
          </button>
        </div>
      </div>
    </div>
  );
};

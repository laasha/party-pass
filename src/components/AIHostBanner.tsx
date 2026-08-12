import React, { useState } from 'react';
import { Bot, Volume2, VolumeX, Sparkles, Flame, Volume1 } from 'lucide-react';
import { aiHostEngine } from '../utils/aiHostEngine';
import { useI18nStore } from '../store/useI18nStore';

export const AIHostBanner: React.FC = () => {
  const { t, lang } = useI18nStore();
  const [commentary, setCommentary] = useState<string>(t.aiHostGreeting);
  const [isMuted, setIsMuted] = useState<boolean>(aiHostEngine.getMuteState());

  const handleGenerateRoast = () => {
    const roastText = aiHostEngine.getRandomRoast();
    setCommentary(roastText);
    aiHostEngine.speak(roastText, lang);
  };

  const handleVoiceTest = () => {
    const hypeText = aiHostEngine.getRandomHype();
    setCommentary(hypeText);
    aiHostEngine.speak(hypeText, lang);
  };

  const handleToggleMute = () => {
    const muted = aiHostEngine.toggleMute();
    setIsMuted(muted);
  };

  return (
    <div className="w-full bg-gradient-to-r from-purple-950/90 via-slate-900 to-indigo-950/90 border-b border-purple-500/30 px-4 py-2.5 flex items-center justify-between text-white shadow-lg backdrop-blur-md sticky top-[57px] z-30">
      <div className="flex items-center gap-3 overflow-hidden">
        {/* Animated AI Host Avatar */}
        <div className="relative flex-shrink-0">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-amber-400 via-pink-500 to-purple-600 p-0.5 shadow-md shadow-purple-500/30 flex items-center justify-center">
            <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
              <Bot className="w-5 h-5 text-amber-400 animate-pulse" />
            </div>
          </div>
          <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-400 border-2 border-slate-950" />
        </div>

        {/* AI Host Live Commentary Text */}
        <div className="truncate">
          <span className="text-[10px] font-black text-amber-400 uppercase tracking-widest flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-amber-400" />
            <span>{t.aiHostTitle}</span>
          </span>
          <p className="text-xs font-bold text-slate-200 truncate italic">
            "{commentary}"
          </p>
        </div>
      </div>

      {/* Action Buttons: Roast Generator, Voice Test & Speech Mute Toggle */}
      <div className="flex items-center gap-2 flex-shrink-0 pl-2">
        <button
          onClick={handleGenerateRoast}
          className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 text-xs font-black shadow-md transition active:scale-95 flex items-center gap-1 cursor-pointer"
          title="AI Roast"
        >
          <Flame className="w-3.5 h-3.5 fill-slate-950" />
          <span className="hidden sm:inline">{t.aiHostRoastBtn}</span>
        </button>

        <button
          onClick={handleVoiceTest}
          className="px-2.5 py-1.5 rounded-xl bg-purple-900/60 hover:bg-purple-800/80 text-amber-300 text-xs font-bold border border-purple-500/30 transition active:scale-95 flex items-center gap-1 cursor-pointer"
          title="Voice Test"
        >
          <Volume1 className="w-3.5 h-3.5" />
          <span className="hidden md:inline">{t.aiHostVoiceTestBtn}</span>
        </button>

        <button
          onClick={handleToggleMute}
          className="p-1.5 rounded-xl bg-slate-800/90 hover:bg-slate-700 text-slate-300 transition cursor-pointer border border-slate-700"
          title={isMuted ? 'Unmute' : 'Mute'}
        >
          {isMuted ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
        </button>
      </div>
    </div>
  );
};


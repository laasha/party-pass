import React from 'react';
import { X, BookOpen, Sparkles, QrCode, Dices, Trophy, User, Crown, Volume2, VolumeX, Moon, Sun, Smartphone, Heart, Share2, HelpCircle } from 'lucide-react';
import { useSettingsStore } from '../store/useSettingsStore';
import { useAuthStore } from '../store/useAuthStore';
import { ENABLE_PRO_BILLING } from '../config/features';
import { useGameStore } from '../store/useGameStore';
import { GameType } from '../types';

interface UnifiedMenuModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenRules: (gameType: GameType) => void;
  onOpenPro: () => void;
  onOpenShare: () => void;
  onOpenPunishment: () => void;
  onOpenAwards: () => void;
  onOpenAccount: () => void;
  onOpenCustomWords: () => void;
  onOpenAdmin: () => void;
  onOpenBuyDrink?: () => void;
  onOpenMultiPhoneRoom?: () => void;
  onOpenReferral?: () => void;
}

export const UnifiedMenuModal: React.FC<UnifiedMenuModalProps> = ({
  isOpen,
  onClose,
  onOpenRules,
  onOpenPro,
  onOpenShare,
  onOpenPunishment,
  onOpenAwards,
  onOpenAccount,
  onOpenCustomWords,
  onOpenAdmin,
  onOpenBuyDrink,
  onOpenMultiPhoneRoom,
  onOpenReferral
}) => {
  const { soundEnabled, toggleSound, darkTheme, toggleDarkTheme, vibrationEnabled, toggleVibration, isProUser, familySafeMode, toggleFamilySafeMode } = useSettingsStore();
  const { currentUser } = useAuthStore();
  const { config, gamePhase } = useGameStore();

  if (!isOpen) return null;

  const handleAction = (action: () => void) => {
    action();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-4 animate-in fade-in duration-200">
      <div className="bg-slate-900 border-t sm:border border-slate-800 rounded-t-3xl sm:rounded-3xl p-6 max-w-md w-full shadow-2xl text-white relative space-y-4 max-h-[90vh] overflow-y-auto">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Title */}
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-purple-600 via-pink-500 to-amber-400 flex items-center justify-center shadow-md">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-black tracking-wide text-white">SUFRA მენიუ</h3>
            <p className="text-[11px] text-slate-400">ინსტრუმენტები & პარამეტრები</p>
          </div>
        </div>

        {/* Account Info Pill */}
        <div 
          onClick={() => handleAction(onOpenAccount)}
          className="p-3 rounded-2xl bg-purple-950/40 border border-purple-500/30 flex items-center justify-between cursor-pointer hover:bg-purple-900/50 transition"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-purple-600/30 flex items-center justify-center text-purple-300 font-bold">
              <User className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-extrabold text-white">
                {currentUser ? currentUser.name : 'ექაუნთის მართვა'}
              </p>
              <p className="text-[10px] text-amber-400 font-semibold">
                {ENABLE_PRO_BILLING ? (isProUser ? '✨ PRO მომხმარებელი' : 'FREE ვერსია') : 'სტანდარტული ვერსია 🍷'}
              </p>
            </div>
          </div>
          <span className="text-xs text-purple-300 font-bold">მართვა →</span>
        </div>

        {/* Section 1: Multi-Phone & PWA */}
        <div className="space-y-2 pt-1">
          <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 block px-1">
            📱 ონლაინ & ოთახი
          </span>
          <div className="grid grid-cols-1 gap-2">
            <button
              onClick={() => handleAction(onOpenMultiPhoneRoom || (() => {}))}
              className="p-3.5 rounded-2xl bg-gradient-to-r from-amber-500/20 via-orange-500/20 to-purple-500/20 hover:from-amber-500/30 border border-amber-500/40 text-amber-200 flex items-center justify-between text-xs font-black transition cursor-pointer shadow-md"
            >
              <div className="flex items-center gap-2.5">
                <Smartphone className="w-5 h-5 text-amber-400" />
                <span>📱 საკუთარი ტელეფონებით თამაში (Multi-Phone)</span>
              </div>
              <span className="text-[10px] bg-amber-500/30 text-amber-300 font-extrabold px-2 py-0.5 rounded-full border border-amber-500/40">LIVE</span>
            </button>

            <button
              onClick={() => {
                const event = (window as any).deferredPWAInstallPrompt;
                if (event) {
                  event.prompt();
                } else {
                  alert('📱 აპლიკაციის დასაყენებლად:\n1. Safari/Chrome მენიუში დააჭირეთ "Share" (გაზიარება)\n2. აირჩიეთ "Add to Home Screen" (ეკრანზე დამატება)');
                }
                onClose();
              }}
              className="p-3 rounded-2xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700/80 text-slate-200 flex items-center gap-2.5 text-xs font-extrabold transition cursor-pointer"
            >
              <span className="text-base">🍷</span>
              <span>📱 აპლიკაციის დაყენება ტელეფონში (PWA)</span>
            </button>
          </div>
        </div>

        {/* Section 2: Entertainment & Tools */}
        <div className="space-y-2 pt-2 border-t border-slate-800">
          <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 block px-1">
            🛠️ ინსტრუმენტები & გართობა
          </span>
          <div className="grid grid-cols-2 gap-2">
            {gamePhase !== 'CATALOG' && (
              <button
                onClick={() => handleAction(() => onOpenRules(config.gameType))}
                className="p-3 rounded-2xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-300 flex items-center gap-2 text-xs font-bold transition cursor-pointer col-span-2"
              >
                <BookOpen className="w-4 h-4 text-amber-400" />
                <span>წესები ({config.gameType})</span>
              </button>
            )}

            <button
              onClick={() => handleAction(onOpenPunishment)}
              className="p-3 rounded-2xl bg-slate-800/90 hover:bg-slate-800 border border-slate-700 text-slate-200 flex items-center gap-2 text-xs font-bold transition cursor-pointer"
            >
              <Dices className="w-4 h-4 text-amber-400" />
              <span>ჯარიმების რულეტკა</span>
            </button>

            <button
              onClick={() => handleAction(onOpenAwards)}
              className="p-3 rounded-2xl bg-slate-800/90 hover:bg-slate-800 border border-slate-700 text-slate-200 flex items-center gap-2 text-xs font-bold transition cursor-pointer"
            >
              <Trophy className="w-4 h-4 text-amber-300" />
              <span>საღამოს ჯილდოები</span>
            </button>

            <button
              onClick={() => handleAction(onOpenCustomWords)}
              className="p-3 rounded-2xl bg-slate-800/90 hover:bg-slate-800 border border-slate-700 text-slate-200 flex items-center gap-2 text-xs font-bold transition cursor-pointer col-span-2"
            >
              <Crown className="w-4 h-4 text-purple-400" />
              <span>ჩვენი სამეგობრო შიდა ხუმრობები</span>
            </button>

            <button
              onClick={() => handleAction(onOpenShare)}
              className={`p-3 rounded-2xl bg-slate-800/90 hover:bg-slate-800 border border-slate-700 text-slate-200 flex items-center gap-2 text-xs font-bold transition cursor-pointer ${!ENABLE_PRO_BILLING ? 'col-span-2 justify-center' : ''}`}
            >
              <QrCode className="w-4 h-4 text-amber-400" />
              <span>მაგიდის QR კოდი</span>
            </button>

            {ENABLE_PRO_BILLING && (
              <button
                onClick={() => handleAction(onOpenPro)}
                className="p-3 rounded-2xl bg-gradient-to-r from-amber-500/20 to-orange-500/20 hover:from-amber-500/30 text-amber-300 border border-amber-500/40 flex items-center gap-2 text-xs font-bold transition cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>{isProUser ? 'PRO Active 💎' : 'PRO ვერსია 💎'}</span>
              </button>
            )}

            {ENABLE_PRO_BILLING && onOpenReferral && (
              <button
                onClick={() => handleAction(onOpenReferral)}
                className="p-3 rounded-2xl bg-gradient-to-r from-pink-500/20 to-purple-500/20 hover:from-pink-500/30 text-pink-300 border border-pink-500/40 flex items-center gap-2 text-xs font-bold transition cursor-pointer col-span-2"
              >
                <span className="text-base">🎁</span>
                <span>მოიწვიე მეგობარი და მიიღე 7 დღე PRO უფასოდ!</span>
              </button>
            )}
          </div>
        </div>

        {/* Quick Toggles Bar */}
        <div className="pt-2 border-t border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400 font-medium">პარამეტრები:</span>
            
            {/* Family Safe Mode Toggle */}
            <button
              onClick={toggleFamilySafeMode}
              className={`px-2.5 py-1 rounded-xl text-[11px] font-bold border transition cursor-pointer flex items-center gap-1 ${
                familySafeMode
                  ? 'bg-emerald-950 text-emerald-300 border-emerald-500/50'
                  : 'bg-slate-800 text-slate-400 border-slate-700'
              }`}
              title="ოჯახური უსაფრთხო რეჟიმი (18+ შინაარსის გათიშვა)"
            >
              <span>🛡️ Family Safe</span>
              {familySafeMode && <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />}
            </button>
          </div>
          
          <div className="flex gap-2">
            {/* Sound Toggle */}
            <button
              onClick={toggleSound}
              className={`p-2.5 rounded-xl border transition cursor-pointer ${
                soundEnabled ? 'bg-indigo-600/30 text-indigo-300 border-indigo-500/40' : 'bg-slate-800 text-slate-500 border-slate-700'
              }`}
              title="ხმა"
            >
              {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>

            {/* Theme Toggle */}
            <button
              onClick={toggleDarkTheme}
              className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 transition cursor-pointer"
              title="თემა"
            >
              {darkTheme ? <Moon className="w-4 h-4 text-purple-400" /> : <Sun className="w-4 h-4 text-amber-400" />}
            </button>

            {/* Vibration Toggle */}
            <button
              onClick={toggleVibration}
              className={`p-2.5 rounded-xl border transition cursor-pointer ${
                vibrationEnabled ? 'bg-amber-600/30 text-amber-300 border-amber-500/40' : 'bg-slate-800 text-slate-500 border-slate-700'
              }`}
              title="ვიბრაცია"
            >
              <Smartphone className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Footer Admin Link */}
        <div className="pt-2 text-center border-t border-slate-800">
          <button
            onClick={() => handleAction(onOpenAdmin)}
            className="text-xs text-slate-300 hover:text-white underline transition cursor-pointer"
          >
            👑 ადმინ პანელში შესვლა
          </button>
        </div>

      </div>
    </div>
  );
};

import React, { useState, useEffect } from 'react';
import { Crown, X, Volume2, Sparkles } from 'lucide-react';
import { useSettingsStore } from '../store/useSettingsStore';

interface InterstitialAdModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenPro: () => void;
}

export const InterstitialAdModal: React.FC<InterstitialAdModalProps> = ({
  isOpen,
  onClose,
  onOpenPro
}) => {
  const { isProUser } = useSettingsStore();
  const [countdown, setCountdown] = useState(5);

  useEffect(() => {
    if (!isOpen || isProUser) return;
    setCountdown(5);
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isOpen, isProUser]);

  // PRO users NEVER see interstitial ads!
  if (!isOpen || isProUser) return null;

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-slate-950/95 backdrop-blur-2xl animate-fade-in">
      <div className="relative w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl overflow-hidden text-center">
        
        {/* Glow ambient */}
        <div className="absolute -top-20 -left-20 w-48 h-48 bg-amber-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -right-20 w-48 h-48 bg-purple-500/20 rounded-full blur-3xl pointer-events-none" />

        <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
          <span className="px-2.5 py-0.5 rounded-md bg-amber-500/20 border border-amber-500/40 text-[10px] font-black text-amber-300 uppercase tracking-widest">
            სარეკლამო პაუზა 📺
          </span>

          <button
            onClick={onOpenPro}
            className="text-xs font-black text-amber-400 flex items-center gap-1 hover:underline"
          >
            <Crown className="w-3.5 h-3.5" />
            <span>გათიშე PRO-თი ⭐</span>
          </button>
        </div>

        {/* Ad Body */}
        <div className="my-6 space-y-3">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-tr from-amber-400 to-purple-600 p-0.5 shadow-xl flex items-center justify-center">
            <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
              <Sparkles className="w-8 h-8 text-amber-400 animate-bounce" />
            </div>
          </div>

          <h3 className="text-xl font-black text-white">
            წვეულების სასმელები & სნექები 15 წუთში! 🍷
          </h3>
          <p className="text-xs text-slate-400 font-semibold max-w-xs mx-auto">
            შეკვეთა მოგიტანენ პირდაპირ სუფრასთან. გამოიყენეთ პრომოკოდი <strong className="text-amber-300">SUFRA2026</strong> და მიიღეთ 20% ფასდაკლება!
          </p>
        </div>

        {/* Action Button: Timer Countdown or Instant Close */}
        <div className="pt-4 border-t border-slate-800">
          {countdown > 0 ? (
            <div className="py-3 px-4 rounded-2xl bg-slate-800 text-slate-400 font-bold text-xs">
              რეკლამა დაიხურება {countdown} წამში...
            </div>
          ) : (
            <button
              onClick={onClose}
              className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg transition active:scale-95 cursor-pointer flex items-center justify-center gap-2"
            >
              <span>განაგრძეთ თამაში ▶</span>
            </button>
          )}
        </div>

      </div>
    </div>
  );
};

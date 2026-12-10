import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Crown, Sparkles, Check, X, ShieldCheck, Flame, Zap, CreditCard, Lock, Share2 } from 'lucide-react';
import { useSettingsStore } from '../store/useSettingsStore';
import { ENABLE_PRO_BILLING } from '../config/features';

interface ProUnlockModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ProUnlockModal: React.FC<ProUnlockModalProps> = ({ isOpen, onClose }) => {
  const { isProUser, setProUser } = useSettingsStore();
  const [promoCode, setPromoCode] = useState('');
  const [promoSuccess, setPromoSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  if (!ENABLE_PRO_BILLING || !isOpen) return null;

  const handleFlittPayment = () => {
    setLoading(true);
    // Simulate Flitt.ge Checkout API Redirect / Instant Instant Verification
    setTimeout(() => {
      setLoading(false);
      setProUser(true);
      onClose();
    }, 1200);
  };

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoCode.trim().toUpperCase() === 'PARTY2026' || promoCode.trim().toUpperCase() === 'PRO') {
      setPromoSuccess(true);
      setProUser(true);
      setTimeout(() => {
        onClose();
      }, 1000);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="w-full max-w-md bg-gradient-to-b from-slate-900 via-slate-900 to-purple-950/90 border-2 border-amber-500/50 rounded-3xl p-6 text-white shadow-2xl relative overflow-hidden"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-slate-800/80 text-slate-400 hover:text-white flex items-center justify-center border border-slate-700 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Header Crown */}
          <div className="text-center mb-5">
            <div className="w-16 h-16 mx-auto rounded-3xl bg-gradient-to-tr from-amber-400 via-orange-500 to-pink-500 p-0.5 shadow-xl shadow-amber-900/40 mb-3 flex items-center justify-center">
              <div className="w-full h-full bg-slate-950 rounded-[22px] flex items-center justify-center">
                <Crown className="w-8 h-8 text-amber-400 animate-pulse" />
              </div>
            </div>

            <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-amber-500/20 text-amber-300 border border-amber-500/40">
              💎 Party Pass PRO
            </span>

            <h2 className="text-2xl sm:text-3xl font-black mt-2 bg-gradient-to-r from-amber-200 via-orange-200 to-pink-200 bg-clip-text text-transparent">
              გახსენი სრული წვდომა!
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              წლიური გამოწერა: 1 წლიანი სრული წვდომა ყველა თამაშსა და ფუნქციაზე.
            </p>
          </div>

          {/* Pro Benefits List */}
          <div className="space-y-2.5 mb-5 bg-slate-950/60 p-4 rounded-2xl border border-slate-800">
            {[
              { icon: <Flame className="w-4 h-4 text-rose-400" />, title: '🔞 200+ Extreme 18+ ექსკლუზიური შეკითხვები & დავალებები' },
              { icon: <Zap className="w-4 h-4 text-amber-400" />, title: '🤖 AI სიტყვებისა და შეკითხვების გენერატორი' },
              { icon: <Sparkles className="w-4 h-4 text-purple-400" />, title: '👑 VIP ექსკლუზიური თემები & პაკეტები' },
              { icon: <Share2 className="w-4 h-4 text-blue-400" />, title: '📦 საკუთარი პაკეტების შექმნა & გაზიარება' },
              { icon: <ShieldCheck className="w-4 h-4 text-emerald-400" />, title: '🚫 100% წვდომა სარეკლამო ბანერების გარეშე' }
            ].map((b, idx) => (
              <div key={idx} className="flex items-center gap-3 text-xs font-semibold text-slate-200">
                <div className="w-7 h-7 rounded-xl bg-slate-800 flex items-center justify-center shrink-0 border border-slate-700">
                  {b.icon}
                </div>
                <span>{b.title}</span>
              </div>
            ))}
          </div>

          {/* Pricing Box */}
          <div className="text-center bg-gradient-to-r from-amber-500/10 via-purple-500/10 to-pink-500/10 p-3.5 rounded-2xl border border-amber-500/30 mb-4">
            <span className="text-[10px] text-amber-300 font-bold uppercase tracking-wider block mb-1">
              ⚡ წლიური პაკეტი (12 თვე):
            </span>
            <div className="text-3xl font-black text-white flex items-center justify-center gap-2">
              <span>9.99 ₾</span>
              <span className="text-xs text-slate-400 font-normal line-through">25.00 ₾</span>
              <span className="text-xs text-amber-400 font-bold">/ წელი</span>
            </div>
            <span className="text-[10px] text-emerald-400 font-bold">წლიური გამოწერა • წვდომა 1 წლის განმავლობაში</span>
          </div>

          {/* Payment & Actions */}
          <div className="space-y-3">
            {!isProUser ? (
              <>
                {/* Flitt Payment Gateway Button */}
                <button
                  id="flitt-pay-btn"
                  onClick={handleFlittPayment}
                  disabled={loading}
                  className="w-full py-4 bg-gradient-to-r from-amber-400 via-orange-500 to-pink-600 hover:from-amber-300 hover:to-pink-500 text-slate-950 font-black text-sm sm:text-base rounded-2xl shadow-lg shadow-amber-900/40 transition active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <CreditCard className="w-5 h-5" />
                  <span>{loading ? 'გადახდა იტვირთება...' : '💳 Flitt (BOG / TBC / Apple Pay) • 9.99 ₾ / წელი'}</span>
                </button>

                {/* Promo Code Entry */}
                <form onSubmit={handleApplyPromo} className="flex gap-2 pt-1">
                  <input
                    type="text"
                    placeholder="პრომო კოდი (მაგ: PARTY2026)"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    className="flex-1 px-3 py-2 bg-slate-950/80 border border-slate-700 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-amber-300 font-bold text-xs rounded-xl border border-slate-700 transition cursor-pointer"
                  >
                    გამოყენება
                  </button>
                </form>

                {promoSuccess && (
                  <p className="text-xs text-emerald-400 text-center font-bold">
                    🎉 პრომო კოდი წარმატებით გააქტიურდა! PRO წვდომა გახსნილია!
                  </p>
                )}
              </>
            ) : (
              <div className="p-3 bg-emerald-950/60 border border-emerald-500/50 rounded-2xl text-center text-emerald-300 text-xs font-extrabold flex items-center justify-center gap-2">
                <Check className="w-4 h-4" />
                <span>შენ უკვე გაქვს PRO წვდომა! 🎉</span>
              </div>
            )}
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};

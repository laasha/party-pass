import React, { useState } from 'react';
import { Gift, Copy, Check, Share2, Sparkles, X, ShieldCheck } from 'lucide-react';
import { useAuthStore } from '../store/useAuthStore';

interface ReferralModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenAccount: () => void;
}

export const ReferralModal: React.FC<ReferralModalProps> = ({ isOpen, onClose, onOpenAccount }) => {
  const { currentUser, redeemReferralCode } = useAuthStore();
  const [copied, setCopied] = useState(false);
  const [inputCode, setInputCode] = useState('');
  const [feedback, setFeedback] = useState<{ success?: boolean; text?: string }>({});

  if (!isOpen) return null;

  const referralCode = currentUser?.referralCode || 'SUFRA-GIFT-7DAYS';
  const baseUrl = typeof window !== 'undefined' ? window.location.origin : 'https://sufra.fun';
  const referralUrl = `${baseUrl}/?ref=${referralCode}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(referralUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleRedeem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputCode.trim()) return;
    const res = redeemReferralCode(inputCode.trim());
    setFeedback({ success: res.success, text: res.message });
    if (res.success) {
      setInputCode('');
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-gradient-to-b from-slate-900 via-slate-900 to-purple-950/90 border border-amber-500/40 rounded-3xl p-6 text-white relative shadow-2xl overflow-hidden">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-xl bg-slate-800/80 transition cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="text-center mb-5">
          <div className="w-16 h-16 mx-auto rounded-3xl bg-gradient-to-tr from-amber-400 via-pink-500 to-purple-600 p-0.5 shadow-xl shadow-amber-900/40 mb-3 flex items-center justify-center">
            <div className="w-full h-full bg-slate-950 rounded-[22px] flex items-center justify-center text-3xl">
              🎁
            </div>
          </div>
          <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-amber-500/20 text-amber-300 border border-amber-500/40">
            🎁 საჩუქარი მეგობრებს
          </span>
          <h2 className="text-2xl font-black mt-2 bg-gradient-to-r from-amber-200 via-pink-200 to-purple-200 bg-clip-text text-transparent">
            1 კვირა (7 დღე) PRO უფასოდ!
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            გაუზიარე ბმული მეგობარს ან შეიყვანე მოწვევით მიღებული კოდი!
          </p>
        </div>

        {currentUser ? (
          <div className="space-y-4">
            {/* Share Your Code Box */}
            <div className="p-4 rounded-2xl bg-slate-950 border border-purple-500/30 text-center">
              <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider block mb-1">
                შენი უნიკალური მოწვევის ბმული:
              </span>
              <div className="text-base font-mono font-black text-white bg-slate-900 p-2.5 rounded-xl border border-slate-800 my-2 select-all break-all">
                {referralUrl}
              </div>
              <button
                onClick={handleCopy}
                className="w-full py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs rounded-xl flex items-center justify-center gap-2 transition active:scale-95 cursor-pointer shadow-md"
              >
                {copied ? <Check className="w-4 h-4 text-slate-950" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? 'ბმული დაკოპირდა!' : 'ბმულის დაკოპირება & გაზიარება'}</span>
              </button>
            </div>

            {/* Redeem Code Input */}
            <form onSubmit={handleRedeem} className="space-y-2 pt-2 border-t border-slate-800">
              <label className="text-xs font-bold text-slate-300 block">
                გაქვს მიღებული მოწვევის კოდი?
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="მაგ: SUFRA-88219"
                  value={inputCode}
                  onChange={(e) => setInputCode(e.target.value.toUpperCase())}
                  className="flex-1 px-3 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-xs text-amber-300 font-bold uppercase placeholder-slate-500 focus:outline-none focus:border-amber-400"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 bg-purple-600 hover:bg-purple-500 text-white font-black text-xs rounded-xl transition active:scale-95 cursor-pointer"
                >
                  გააქტიურება
                </button>
              </div>
            </form>

            {feedback.text && (
              <div className={`p-3 rounded-xl text-xs font-bold text-center ${
                feedback.success ? 'bg-emerald-950/80 text-emerald-300 border border-emerald-500/40' : 'bg-red-950/80 text-red-300 border border-red-500/40'
              }`}>
                {feedback.text}
              </div>
            )}
          </div>
        ) : (
          <div className="p-5 bg-slate-950 rounded-2xl border border-slate-800 text-center space-y-3">
            <p className="text-xs text-slate-300 font-bold">
              მოწვევის კოდის მისაღებად და 7-დღიანი PRO საჩუქრის გასააქტიურებლად გაიარეთ Google ავტორიზაცია!
            </p>
            <button
              onClick={() => {
                onClose();
                onOpenAccount();
              }}
              className="w-full py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-black text-xs rounded-xl shadow-lg transition active:scale-95 cursor-pointer"
            >
              🔑 Google-ით შესვლა
            </button>
          </div>
        )}

      </div>
    </div>
  );
};

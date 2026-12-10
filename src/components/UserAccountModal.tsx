import React, { useEffect, useState } from 'react';
import { User, LogOut, Mail, Sparkles, X, Gift, LogIn, AlertCircle } from 'lucide-react';
import { useAuthStore } from '../store/useAuthStore';
import { useSettingsStore } from '../store/useSettingsStore';
import { ENABLE_PRO_BILLING } from '../config/features';
import { renderGoogleButton, isGoogleAuthAvailable, triggerGooglePopup, signOutGoogle } from '../utils/googleAuth';

interface UserAccountModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenPro: () => void;
  onOpenReferral?: () => void;
}

export const UserAccountModal: React.FC<UserAccountModalProps> = ({
  isOpen,
  onClose,
  onOpenPro,
  onOpenReferral
}) => {
  const { currentUser, loginWithGoogle, logout } = useAuthStore();
  const { setProUser } = useSettingsStore();

  const [inputEmail, setInputEmail] = useState('');
  const [inputName, setInputName] = useState('');
  const [googleReady, setGoogleReady] = useState(false);
  const [showEmailForm, setShowEmailForm] = useState(false);
  const googleEnabled = isGoogleAuthAvailable();

  // Render Google button when modal opens
  useEffect(() => {
    if (!isOpen || currentUser || !googleEnabled) return;

    setGoogleReady(false);
    const timer = setTimeout(async () => {
      const success = await renderGoogleButton('google-login-btn-container', (user) => {
        loginWithGoogle(user.email, user.name, user.picture, user.sub);
      });
      setGoogleReady(success);
    }, 150);

    return () => clearTimeout(timer);
  }, [isOpen, currentUser, loginWithGoogle, googleEnabled]);

  if (!isOpen) return null;

  const handleEmailLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputEmail.trim()) return;
    const name = inputName.trim() || inputEmail.split('@')[0];
    loginWithGoogle(inputEmail.trim(), name);
    setInputEmail('');
    setInputName('');
  };

  const handleLogout = () => {
    signOutGoogle();
    logout();
    setProUser(false);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-slate-900 border border-purple-500/40 rounded-3xl p-6 text-white relative shadow-2xl overflow-hidden">

        {/* Decorative gradient */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 via-indigo-500 to-pink-500 rounded-t-3xl" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-xl bg-slate-800/80 cursor-pointer transition"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-purple-600/20 border border-purple-500/40 flex items-center justify-center text-purple-400 overflow-hidden">
            {currentUser?.picture ? (
              <img src={currentUser.picture} alt={currentUser.name} className="w-full h-full object-cover" />
            ) : (
              <User className="w-6 h-6" />
            )}
          </div>
          <div>
            <h2 className="text-xl font-black text-white">ექაუნთის მართვა 👤</h2>
            <p className="text-xs text-slate-400">
              {ENABLE_PRO_BILLING
                ? (googleEnabled ? 'Google ავტორიზაცია & PRO წვდომა' : 'ელ-ფოსტა & PRO წვდომა')
                : 'პროფილი და სუფრის პროგრესის შენახვა'}
            </p>
          </div>
        </div>

        {currentUser ? (
          /* ── LOGGED IN VIEW ── */
          <div className="space-y-4">

            {/* User Card */}
            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-extrabold text-base text-white">{currentUser.name}</h3>
                  <span className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
                    <Mail className="w-3.5 h-3.5 text-purple-400" />
                    {currentUser.email}
                  </span>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-black flex items-center gap-1 ${
                  ENABLE_PRO_BILLING && currentUser.isPro
                    ? 'bg-amber-400 text-slate-950 shadow-md shadow-amber-400/20'
                    : 'bg-slate-800 text-slate-300 border border-slate-700'
                }`}>
                  {ENABLE_PRO_BILLING ? (currentUser.isPro ? '💎 PRO Active' : 'FREE') : 'STANDARD'}
                </span>
              </div>

              {ENABLE_PRO_BILLING && currentUser.isPro && (
                <div className="pt-3 border-t border-slate-800/80 text-[11px] text-slate-400 space-y-1">
                  <div className="flex justify-between">
                    <span>შენაძენის თარიღი:</span>
                    <span className="text-amber-300 font-bold">{currentUser.purchaseDate || 'აქტიურია'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Flitt ტრანზაქციის ID:</span>
                    <span className="text-purple-300 font-bold">{currentUser.flittTxId || 'FLT-FREE'}</span>
                  </div>
                </div>
              )}
            </div>

            {/* Referral Button */}
            {ENABLE_PRO_BILLING && onOpenReferral && (
              <button
                onClick={() => { onClose(); onOpenReferral(); }}
                className="w-full py-3 bg-gradient-to-r from-amber-500/20 to-purple-600/20 hover:from-amber-500/30 hover:to-purple-600/30 text-amber-300 border border-amber-500/40 font-black text-xs rounded-2xl transition active:scale-95 flex items-center justify-center gap-2 cursor-pointer shadow-sm"
              >
                <Gift className="w-4 h-4 text-amber-400" />
                <span>🎁 მოიწვიე მეგობარი და მიიღე 7 დღე PRO უფასოდ!</span>
              </button>
            )}

            {/* Upgrade to PRO */}
            {ENABLE_PRO_BILLING && !currentUser.isPro && (
              <button
                onClick={() => { onClose(); onOpenPro(); }}
                className="w-full py-3.5 bg-gradient-to-r from-amber-400 via-orange-500 to-pink-600 text-slate-950 font-black text-xs rounded-2xl shadow-lg hover:scale-[1.02] transition active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-slate-950" />
                <span>PRO სტატუსის გააქტიურება (Flitt) 💎</span>
              </button>
            )}

            {/* Logout */}
            <button
              onClick={handleLogout}
              className="w-full py-3 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 font-bold text-xs rounded-2xl transition flex items-center justify-center gap-2 cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>სისტემიდან გამოსვლა</span>
            </button>
          </div>

        ) : (
          /* ── LOGIN VIEW ── */
          <div className="space-y-4">

            {/* Google Sign-In Official Button */}
            {googleEnabled ? (
              <div className="space-y-2">
                <p className="text-xs text-slate-400 text-center font-medium">Google ექაუნთით შესვლა:</p>
                
                <div
                  id="google-login-btn-container"
                  className="flex justify-center min-h-[44px] items-center"
                />
              </div>
            ) : (
              /* No client ID — show informational box */
              <div className="bg-amber-950/30 border border-amber-500/30 rounded-2xl p-4 flex gap-3 items-start">
                <AlertCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold text-amber-300">Google ავტ. მალე დაემატება</p>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    სანამ Google Sign-In გამოჩნდება, გამოიყენე ელ-ფოსტა.
                  </p>
                </div>
              </div>
            )}

            {/* Divider */}
            <div className="relative flex py-1 items-center">
              <div className="flex-grow border-t border-slate-800" />
              <span className="mx-3 text-[10px] text-slate-500 uppercase font-bold tracking-wide">
                {googleEnabled ? 'ან ელ-ფოსტით' : 'ელ-ფოსტით შესვლა'}
              </span>
              <div className="flex-grow border-t border-slate-800" />
            </div>

            {/* Email Form */}
            <form onSubmit={handleEmailLogin} className="space-y-3">
              <input
                id="account-email-input"
                name="email"
                aria-label="Email address"
                type="email"
                required
                value={inputEmail}
                onChange={(e) => setInputEmail(e.target.value)}
                placeholder="your.email@gmail.com"
                className="w-full bg-slate-950 border border-slate-800 focus:border-purple-500 rounded-2xl px-4 py-2.5 text-xs text-white placeholder-slate-600 focus:outline-none transition"
              />
              <input
                id="account-name-input"
                name="name"
                aria-label="Player name"
                type="text"
                value={inputName}
                onChange={(e) => setInputName(e.target.value)}
                placeholder="სახელი (არასავალდებულო)"
                className="w-full bg-slate-950 border border-slate-800 focus:border-purple-500 rounded-2xl px-4 py-2.5 text-xs text-white placeholder-slate-600 focus:outline-none transition"
              />
              <button
                type="submit"
                className="w-full py-3 bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs rounded-2xl border border-purple-500/40 transition active:scale-95 cursor-pointer flex items-center justify-center gap-2"
              >
                <Mail className="w-4 h-4" />
                ელ-ფოსტით შესვლა
              </button>
            </form>

            <p className="text-[11px] text-slate-500 text-center">
              ექაუნთი გჭირდება მხოლოდ PRO სტატუსისა და პროგრესის შენახვისთვის.
            </p>
          </div>
        )}

      </div>
    </div>
  );
};

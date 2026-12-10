import React, { useState } from 'react';
import { Home, User, BookOpen, Menu, Tv } from 'lucide-react';
import { useSettingsStore } from '../store/useSettingsStore';
import { useGameStore } from '../store/useGameStore';
import { useAuthStore } from '../store/useAuthStore';
import { GameType } from '../types';
import { UnifiedMenuModal } from './UnifiedMenuModal';
import { LanguageSwitcher } from './LanguageSwitcher';
import { useI18nStore } from '../store/useI18nStore';
import { ENABLE_PRO_BILLING } from '../config/features';

interface NavbarProps {
  onOpenCustomWords: () => void;
  onOpenPro: () => void;
  onOpenShare: () => void;
  onOpenFeedback: () => void;
  onOpenAdmin: () => void;
  onOpenPunishment: () => void;
  onOpenAwards: () => void;
  onOpenAccount: () => void;
  onOpenRules: (gameType: GameType) => void;
  onOpenMultiPhoneRoom?: () => void;
  onOpenReferral?: () => void;
  onOpenTVHost?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenCustomWords,
  onOpenPro,
  onOpenShare,
  onOpenFeedback,
  onOpenAdmin,
  onOpenPunishment,
  onOpenAwards,
  onOpenAccount,
  onOpenRules,
  onOpenMultiPhoneRoom,
  onOpenReferral,
  onOpenTVHost
}) => {
  const { currentUser } = useAuthStore();
  const { isProUser } = useSettingsStore();
  const { gamePhase, resetToCatalog, config } = useGameStore();
  const { t } = useI18nStore();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <header className="w-full bg-slate-900/90 backdrop-blur-md border-b border-slate-800 text-white sticky top-0 z-40 px-2.5 sm:px-3 py-2 sm:py-2.5 shadow-lg overflow-x-clip">
        <div className="max-w-4xl mx-auto flex items-center justify-between gap-2">
          
          {/* Left: Brand Logo */}
          <div className="flex items-center gap-2 cursor-pointer min-w-0 shrink-0" onClick={resetToCatalog}>
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 flex items-center justify-center shadow-md shadow-amber-500/20 border border-amber-400/30 shrink-0">
              <span className="text-base sm:text-lg">🍷</span>
            </div>
            <div className="min-w-0">
              <h1 className="font-black text-base sm:text-lg tracking-wider leading-none bg-gradient-to-r from-amber-300 via-rose-300 to-purple-300 bg-clip-text text-transparent flex items-center gap-1">
                <span>SUFRA</span>
                {ENABLE_PRO_BILLING && isProUser && <span className="text-[10px] px-1.5 py-0.2 rounded-md bg-amber-400 text-slate-950 font-black">PRO</span>}
              </h1>
              <span className="hidden sm:flex text-[10px] text-slate-400 font-medium tracking-wider uppercase items-center gap-1 mt-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>{gamePhase === 'CATALOG' ? t.offlineReady : t.games[config.gameType]?.title || config.gameType}</span>
              </span>
            </div>
          </div>

          {/* Right: Sleek Mobile-First Action Buttons */}
          <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">

            {/* Language Switcher Dropdown */}
            <LanguageSwitcher />

            {/* Smart TV Host Mode Button (Desktop/Tablet) */}
            {onOpenTVHost && (
              <button
                id="nav-tv-host-btn"
                onClick={onOpenTVHost}
                className="hidden sm:flex px-2.5 py-2 rounded-xl bg-purple-950/80 hover:bg-purple-900/80 text-amber-300 border border-purple-500/40 transition items-center gap-1.5 text-xs font-black cursor-pointer shadow-sm"
                title="Smart TV Mode"
              >
                <Tv className="w-4 h-4 text-amber-400" />
                <span>{t.smartTVBtn}</span>
              </button>
            )}

            {/* Direct 1-Click Game Rules Button during active game */}
            {gamePhase !== 'CATALOG' && (
              <button
                id="nav-direct-rules-btn"
                onClick={() => onOpenRules(config.gameType)}
                className="p-2 sm:px-2.5 sm:py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 transition flex items-center gap-1.5 text-xs font-black cursor-pointer shadow-sm"
                title={t.rulesBtn}
              >
                <BookOpen className="w-4 h-4 text-amber-400" />
                <span className="hidden sm:inline">{t.rulesBtn}</span>
              </button>
            )}

            {/* Home button (only during active games) */}
            {gamePhase !== 'CATALOG' && (
              <button
                id="nav-home-btn"
                onClick={resetToCatalog}
                className="p-2 sm:p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition flex items-center gap-1 text-xs font-semibold cursor-pointer relative z-10"
                title={t.homeBtn}
              >
                <Home className="w-4 h-4 text-purple-400" />
                <span className="hidden sm:inline">{t.homeBtn}</span>
              </button>
            )}

            {/* User Account Quick Button */}
            <button
              id="nav-user-account-btn"
              onClick={onOpenAccount}
              className="p-2 sm:p-2.5 rounded-xl bg-purple-950/60 hover:bg-purple-900/80 text-purple-300 border border-purple-500/40 transition text-xs font-bold cursor-pointer flex items-center gap-1.5"
              title="ექაუნთი"
            >
              <User className="w-4 h-4 text-purple-300" />
              {currentUser && (
                <span className="text-[11px] font-bold text-slate-200 hidden sm:inline truncate max-w-[70px]">
                  {currentUser.name}
                </span>
              )}
            </button>

            {/* Unified Menu Drawer Button */}
            <button
              id="nav-menu-drawer-btn"
              onClick={() => setIsMenuOpen(true)}
              className="p-2 sm:px-3 sm:py-2.5 rounded-xl bg-gradient-to-r from-amber-500/20 to-purple-600/20 hover:from-amber-500/30 hover:to-purple-600/30 text-amber-300 border border-amber-500/40 transition text-xs font-black cursor-pointer flex items-center gap-1.5 shadow-sm"
              title={t.menuBtn}
            >
              <Menu className="w-4.5 h-4.5 text-amber-400" />
              <span className="hidden sm:inline text-xs">{t.menuBtn}</span>
            </button>

          </div>
        </div>
      </header>

      {/* Unified Mobile Menu Modal */}
      <UnifiedMenuModal
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        onOpenRules={onOpenRules}
        onOpenPro={onOpenPro}
        onOpenShare={onOpenShare}
        onOpenPunishment={onOpenPunishment}
        onOpenAwards={onOpenAwards}
        onOpenAccount={onOpenAccount}
        onOpenCustomWords={onOpenCustomWords}
        onOpenAdmin={onOpenAdmin}
        onOpenMultiPhoneRoom={onOpenMultiPhoneRoom}
        onOpenReferral={onOpenReferral}
      />
    </>
  );
};


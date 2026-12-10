import React, { useState } from 'react';
import { useGameStore } from './store/useGameStore';
import { useSettingsStore } from './store/useSettingsStore';
import { Navbar } from './components/Navbar';
import { GameCatalog } from './components/GameCatalog';
import { ImposterGameView } from './components/ImposterGameView';
import { AliasGameView } from './components/AliasGameView';
import { ChameleonGameView } from './components/ChameleonGameView';
import { TruthOrDareView } from './components/TruthOrDareView';
import { NeverHaveIEverView } from './components/NeverHaveIEverView';
import { MostLikelyToView } from './components/MostLikelyToView';
import { BombGameView } from './components/BombGameView';
import { SecretMissionView } from './components/SecretMissionView';
import { CharadesGameView } from './components/CharadesGameView';
import { ToastMasterView } from './components/ToastMasterView';
import { CustomWordsModal } from './components/CustomWordsModal';
import { ProUnlockModal } from './components/ProUnlockModal';
import { ShareModal } from './components/ShareModal';
import { FeedbackModal } from './components/FeedbackModal';
import { PWAInstallBanner } from './components/PWAInstallBanner';
import { AdBanner } from './components/AdBanner';
import { PartyRouletteModal } from './components/PartyRouletteModal';
import { ExitGameModal } from './components/ExitGameModal';
import { AdminDashboardModal } from './components/AdminDashboardModal';
import { LegalTermsModal } from './components/LegalTermsModal';
import { ViralStoryCardModal } from './components/ViralStoryCardModal';
import { GameRulesModal } from './components/GameRulesModal';
import { PunishmentWheelModal } from './components/PunishmentWheelModal';
import { PostGameAwardsModal } from './components/PostGameAwardsModal';
import { UserAccountModal } from './components/UserAccountModal';
import { MultiPhoneRoomModal } from './components/MultiPhoneRoomModal';
import { GameModeSelectionModal } from './components/GameModeSelectionModal';
import { ReferralModal } from './components/ReferralModal';
import { SmartTVHostView } from './components/SmartTVHostView';
import { InterstitialAdModal } from './components/InterstitialAdModal';
import { SessionRecoveryBanner } from './components/SessionRecoveryBanner';
import { JoinedRoomBanner } from './components/JoinedRoomBanner';
import { PartyHUD } from './components/PartyHUD';
import { subscribeToSyncEvents } from './utils/multiphoneSync';
import { GameType } from './types';

export default function App() {
  const { gamePhase, config } = useGameStore();
  const { darkTheme } = useSettingsStore();
  const [isCustomWordsOpen, setIsCustomWordsOpen] = useState(false);
  const [isProOpen, setIsProOpen] = useState(false);
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [isFeedbackOpen, setIsFeedbackOpen] = useState(false);
  const [isRouletteOpen, setIsRouletteOpen] = useState(false);
  const [isExitOpen, setIsExitOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isLegalOpen, setIsLegalOpen] = useState(false);
  const [isStoryOpen, setIsStoryOpen] = useState(false);
  const [isPunishmentOpen, setIsPunishmentOpen] = useState(false);
  const [isAwardsOpen, setIsAwardsOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [isMultiPhoneOpen, setIsMultiPhoneOpen] = useState(false);
  const [isReferralOpen, setIsReferralOpen] = useState(false);
  const [isTVHostOpen, setIsTVHostOpen] = useState(false);
  const [isInterstitialAdOpen, setIsInterstitialAdOpen] = useState(false);
  const [activeRulesGame, setActiveRulesGame] = useState<GameType | null>(null);
  const [selectedModeGame, setSelectedModeGame] = useState<GameType | null>(null);

  const [gameOverCount, setGameOverCount] = useState(0);

  React.useEffect(() => {
    if (gamePhase === 'GAME_OVER') {
      setGameOverCount((c) => {
        const next = c + 1;
        if (next % 3 === 0) {
          setIsInterstitialAdOpen(true);
        }
        return next;
      });
    }
  }, [gamePhase]);

  const { players, addPlayer, addMultiplePlayers, setGameConfig, selectGameMode } = useGameStore();

  // Games where each player can use their own phone (support QR multi-phone mode)
  const MULTI_PHONE_GAMES: GameType[] = ['IMPOSTER', 'ALIAS', 'CHAMELEON', 'CHARADES'];

  const handleOpenModeSelect = (gt: GameType) => {
    if (MULTI_PHONE_GAMES.includes(gt)) {
      // Show mode selector (1 phone vs each player's phone)
      setSelectedModeGame(gt);
    } else {
      // Direct launch — no phone-sharing mode applies
      selectGameMode(gt);
    }
  };

  React.useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const roomParam = params.get('room') || params.get('join');
    const refParam = params.get('ref');
    const resetParam = params.get('reset');
    const tvParam = params.get('tv');

    if (resetParam === '1') {
      useGameStore.getState().resetToCatalog();
    }

    if (roomParam) {
      setIsMultiPhoneOpen(true);
    }
    if (refParam) {
      setIsReferralOpen(true);
    }
    if (tvParam === 'true' || window.location.hash === '#tv') {
      setIsTVHostOpen(true);
    }

    const unsubscribe = subscribeToSyncEvents((evt) => {
      if (evt.type === 'PLAYER_JOINED' && evt.playerName) {
        const existing = useGameStore.getState().players.find(p => p.name.toLowerCase() === evt.playerName!.toLowerCase());
        if (!existing) {
          addPlayer(evt.playerName);
        }
      }
    });

    return () => unsubscribe();
  }, [addPlayer]);

  return (
    <div className={`relative min-h-screen flex flex-col font-sans transition-colors duration-300 ${
      darkTheme ? 'bg-slate-950 text-slate-100' : 'bg-slate-950 text-slate-100'
    }`}>
      
      {/* Animated Ambient Background Blobs */}
      <div className="bg-mesh-container">
        <div className="bg-blob-1" />
        <div className="bg-blob-2" />
        <div className="bg-blob-3" />
      </div>

      <div className="relative z-10 flex flex-col min-h-screen">
      {/* Navigation Header */}
      <Navbar
        onOpenCustomWords={() => setIsCustomWordsOpen(true)}
        onOpenPro={() => setIsProOpen(true)}
        onOpenShare={() => setIsShareOpen(true)}
        onOpenFeedback={() => setIsFeedbackOpen(true)}
        onOpenAdmin={() => setIsAdminOpen(true)}
        onOpenPunishment={() => setIsPunishmentOpen(true)}
        onOpenAwards={() => setIsAwardsOpen(true)}
        onOpenAccount={() => setIsAccountOpen(true)}
        onOpenRules={(gt) => setActiveRulesGame(gt)}
        onOpenMultiPhoneRoom={() => setIsMultiPhoneOpen(true)}
        onOpenReferral={() => setIsReferralOpen(true)}
        onOpenTVHost={() => setIsTVHostOpen(true)}
      />

      {/* Active Game Session Auto-Recovery Banner */}
      <SessionRecoveryBanner />

      {/* Multi-Phone Room Connected Controller Banner */}
      <JoinedRoomBanner />

      {/* Main View Area */}
      <main className="flex-1 pb-32 sm:pb-28">
        {gamePhase === 'CATALOG' && (
          <GameCatalog
            onOpenCustomWords={() => setIsCustomWordsOpen(true)}
            onOpenRules={(gt) => setActiveRulesGame(gt)}
            onOpenRoulette={() => setIsRouletteOpen(true)}
            onOpenPunishment={() => setIsPunishmentOpen(true)}
            onOpenLegal={() => setIsLegalOpen(true)}
            onOpenStory={() => setIsStoryOpen(true)}
            onOpenModeSelect={handleOpenModeSelect}
          />
        )}

        {gamePhase !== 'CATALOG' && config.gameType === 'IMPOSTER' && (
          <ImposterGameView />
        )}

        {gamePhase !== 'CATALOG' && config.gameType === 'ALIAS' && (
          <AliasGameView />
        )}

        {gamePhase !== 'CATALOG' && config.gameType === 'CHAMELEON' && (
          <ChameleonGameView />
        )}

        {gamePhase !== 'CATALOG' && config.gameType === 'TRUTH_OR_DARE' && (
          <TruthOrDareView onOpenPunishment={() => setIsPunishmentOpen(true)} />
        )}

        {gamePhase !== 'CATALOG' && config.gameType === 'NEVER_HAVE_I_EVER' && (
          <NeverHaveIEverView />
        )}

        {gamePhase !== 'CATALOG' && config.gameType === 'MOST_LIKELY_TO' && (
          <MostLikelyToView />
        )}

        {gamePhase !== 'CATALOG' && config.gameType === 'BOMB' && (
          <BombGameView />
        )}

        {gamePhase !== 'CATALOG' && config.gameType === 'SECRET_MISSION' && (
          <SecretMissionView />
        )}

        {gamePhase !== 'CATALOG' && config.gameType === 'CHARADES' && (
          <CharadesGameView />
        )}

        {gamePhase !== 'CATALOG' && config.gameType === 'TOAST_MASTER' && (
          <ToastMasterView />
        )}

        {/* Free-Tier Ad Banner (Hidden for PRO users) */}
        <AdBanner onOpenPro={() => setIsProOpen(true)} />
      </main>

      {/* Modals */}
      <CustomWordsModal
        isOpen={isCustomWordsOpen}
        onClose={() => setIsCustomWordsOpen(false)}
      />

      <ProUnlockModal
        isOpen={isProOpen}
        onClose={() => setIsProOpen(false)}
      />

      <ShareModal
        isOpen={isShareOpen}
        onClose={() => setIsShareOpen(false)}
      />

      <FeedbackModal
        isOpen={isFeedbackOpen}
        onClose={() => setIsFeedbackOpen(false)}
      />

      <PWAInstallBanner />

      <PartyRouletteModal
        isOpen={isRouletteOpen}
        onClose={() => setIsRouletteOpen(false)}
      />

      <ExitGameModal
        isOpen={isExitOpen}
        onClose={() => setIsExitOpen(false)}
      />

      <AdminDashboardModal
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
      />

      <LegalTermsModal
        isOpen={isLegalOpen}
        onClose={() => setIsLegalOpen(false)}
      />

      <ViralStoryCardModal
        isOpen={isStoryOpen}
        onClose={() => setIsStoryOpen(false)}
      />

      <GameRulesModal
        isOpen={activeRulesGame !== null}
        gameType={activeRulesGame}
        onClose={() => setActiveRulesGame(null)}
      />

      <PunishmentWheelModal
        isOpen={isPunishmentOpen}
        onClose={() => setIsPunishmentOpen(false)}
      />

      <PostGameAwardsModal
        isOpen={isAwardsOpen}
        onClose={() => setIsAwardsOpen(false)}
        onRestart={() => {
          setIsAwardsOpen(false);
          useGameStore.getState().restartSameGame();
        }}
      />

      <InterstitialAdModal
        isOpen={isInterstitialAdOpen}
        onClose={() => setIsInterstitialAdOpen(false)}
        onOpenPro={() => {
          setIsInterstitialAdOpen(false);
          setIsProOpen(true);
        }}
      />

      <UserAccountModal
        isOpen={isAccountOpen}
        onClose={() => setIsAccountOpen(false)}
        onOpenPro={() => setIsProOpen(true)}
        onOpenReferral={() => setIsReferralOpen(true)}
      />

      <ReferralModal
        isOpen={isReferralOpen}
        onClose={() => setIsReferralOpen(false)}
        onOpenAccount={() => setIsAccountOpen(true)}
      />

      <MultiPhoneRoomModal
        isOpen={isMultiPhoneOpen}
        onClose={() => setIsMultiPhoneOpen(false)}
      />

      <GameModeSelectionModal
        isOpen={selectedModeGame !== null}
        gameType={selectedModeGame}
        onClose={() => setSelectedModeGame(null)}
        onSelectOnePhone={() => {
          if (selectedModeGame) {
            selectGameMode(selectedModeGame);
          }
        }}
        onSelectMultiPhone={() => {
          if (selectedModeGame) {
            selectGameMode(selectedModeGame);
            setIsMultiPhoneOpen(true);
          }
        }}
      />

      {isTVHostOpen && (
        <SmartTVHostView onClose={() => setIsTVHostOpen(false)} />
      )}

      {/* Floating Dynamic Party HUD */}
      <PartyHUD
        onOpenPunishment={() => setIsPunishmentOpen(true)}
        onOpenTVHost={() => setIsTVHostOpen(true)}
        onOpenMultiPhoneRoom={() => setIsMultiPhoneOpen(true)}
        onOpenAwards={() => setIsAwardsOpen(true)}
        onOpenCustomWords={() => setIsCustomWordsOpen(true)}
      />

      </div>
    </div>
  );
}

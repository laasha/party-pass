import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Users,
  PlusCircle,
  ArrowRight,
  Share2,
  Sparkles,
  HelpCircle,
  Flame,
  ShieldAlert,
  Wine,
  Zap,
  PartyPopper,
  FlameKindling
} from 'lucide-react';
import { useGameStore } from '../store/useGameStore';
import { useI18nStore } from '../store/useI18nStore';
import { GameType } from '../types';
import { LandingHeroSection } from './LandingHeroSection';
import { GameIcon } from './GameIcons';
import { GAME_THEMES, GameCategoryGroup, GameThemeConfig } from '../utils/gameThemes';

interface GameCatalogProps {
  onOpenCustomWords: () => void;
  onOpenRules: (gameType: GameType) => void;
  onOpenRoulette: () => void;
  onOpenPunishment: () => void;
  onOpenLegal: () => void;
  onOpenStory: () => void;
  onOpenModeSelect: (gameType: GameType) => void;
}

export type VibeFilter = 'ALL' | 'SUFRA' | 'CHILL' | 'SPICY';

export const GameCatalog: React.FC<GameCatalogProps> = ({ 
  onOpenCustomWords, 
  onOpenRules, 
  onOpenRoulette,
  onOpenPunishment,
  onOpenLegal,
  onOpenStory,
  onOpenModeSelect
}) => {
  const { selectGameMode } = useGameStore();
  const { t } = useI18nStore();
  const [activeVibe, setActiveVibe] = useState<VibeFilter>('ALL');

  const allGames = Object.values(GAME_THEMES);

  const filteredGames = allGames.filter(g => {
    if (activeVibe === 'SUFRA') return g.categoryGroup === 'SUFRA_CULTURE';
    if (activeVibe === 'CHILL') return g.categoryGroup === 'PARTY_DYNAMIC';
    if (activeVibe === 'SPICY') return g.categoryGroup === 'MYSTERY_LOGIC' || g.isAdultPack;
    return true;
  });

  const featuredGames = filteredGames.filter(g => g.isFeatured);

  
  const categories: { key: GameCategoryGroup; title: string; subtitle: string; icon: React.ReactNode; color: string }[] = [
    {
      key: 'MYSTERY_LOGIC',
      title: t.catMysteryTitle,
      subtitle: t.catMysterySub,
      icon: <ShieldAlert className="w-5 h-5 text-red-400" />,
      color: 'from-red-500/20 to-slate-900/40 border-red-500/30'
    },
    {
      key: 'SUFRA_CULTURE',
      title: t.catSufraTitle,
      subtitle: t.catSufraSub,
      icon: <Wine className="w-5 h-5 text-amber-400" />,
      color: 'from-amber-500/20 to-slate-900/40 border-amber-500/30'
    },
    {
      key: 'PARTY_DYNAMIC',
      title: t.catPartyTitle,
      subtitle: t.catPartySub,
      icon: <Zap className="w-5 h-5 text-purple-400" />,
      color: 'from-purple-500/20 to-slate-900/40 border-purple-500/30'
    }
  ];

  return (
    <div className="w-full max-w-5xl mx-auto px-3 sm:px-4 py-2 sm:py-4 text-white space-y-4 sm:space-y-7">
      
      {/* Landing Hero Section */}
      <LandingHeroSection />

      {/* Vibe Selector Toolbar */}
      <div className="flex items-center justify-center gap-1 sm:gap-2 p-1 sm:p-1.5 bg-slate-900/90 border border-purple-500/20 rounded-2xl backdrop-blur-md max-w-md mx-auto shadow-xl">
        <button
          onClick={() => setActiveVibe('ALL')}
          className={`flex-1 py-1.5 sm:py-2 px-2 sm:px-3 rounded-xl text-[11px] sm:text-xs font-black transition flex items-center justify-center gap-1 whitespace-nowrap cursor-pointer ${
            activeVibe === 'ALL'
              ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-md'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Sparkles className="hidden sm:inline w-3.5 h-3.5" />
          <span>{t.vibeAll}</span>
        </button>

        <button
          onClick={() => setActiveVibe('SUFRA')}
          className={`flex-1 py-1.5 sm:py-2 px-2 sm:px-3 rounded-xl text-[11px] sm:text-xs font-black transition flex items-center justify-center gap-1 whitespace-nowrap cursor-pointer ${
            activeVibe === 'SUFRA'
              ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 shadow-md'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Wine className="hidden sm:inline w-3.5 h-3.5" />
          <span>{t.vibeSufra}</span>
        </button>

        <button
          onClick={() => setActiveVibe('CHILL')}
          className={`flex-1 py-1.5 sm:py-2 px-2 sm:px-3 rounded-xl text-[11px] sm:text-xs font-black transition flex items-center justify-center gap-1 whitespace-nowrap cursor-pointer ${
            activeVibe === 'CHILL'
              ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Zap className="hidden sm:inline w-3.5 h-3.5" />
          <span>{t.vibeChill}</span>
        </button>

        <button
          onClick={() => setActiveVibe('SPICY')}
          className={`flex-1 py-1.5 sm:py-2 px-2 sm:px-3 rounded-xl text-[11px] sm:text-xs font-black transition flex items-center justify-center gap-1 whitespace-nowrap cursor-pointer ${
            activeVibe === 'SPICY'
              ? 'bg-gradient-to-r from-rose-600 to-pink-600 text-white shadow-md'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Flame className="hidden sm:inline w-3.5 h-3.5" />
          <span>{t.vibeSpicy}</span>
        </button>
      </div>

      {/* Quick Party Actions (Roulette, Punishment, Story) */}
      <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
        <button
          onClick={onOpenRoulette}
          className="px-3.5 py-2 sm:px-5 sm:py-3 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 hover:from-amber-400 hover:to-red-400 text-slate-950 font-black text-[11px] sm:text-xs shadow-lg shadow-amber-900/30 flex items-center gap-1.5 sm:gap-2 transition active:scale-95 cursor-pointer"
        >
          <span className="text-sm sm:text-base">🎲</span>
          <span>{t.partyRouletteBtn}</span>
        </button>

        <button
          onClick={onOpenPunishment}
          className="px-3.5 py-2 sm:px-5 sm:py-3 rounded-2xl bg-gradient-to-r from-purple-600 via-pink-600 to-amber-500 hover:from-purple-500 hover:to-amber-400 text-white font-black text-[11px] sm:text-xs shadow-lg shadow-purple-900/30 flex items-center gap-1.5 sm:gap-2 transition active:scale-95 cursor-pointer"
        >
          <span className="text-sm sm:text-base">🎯</span>
          <span>{t.penaltyRouletteBtn}</span>
        </button>

        <button
          onClick={onOpenStory}
          className="px-3 py-2 sm:px-4 sm:py-3 rounded-2xl bg-slate-900/80 hover:bg-slate-800 text-pink-300 border border-pink-500/30 font-bold text-[11px] sm:text-xs shadow-md transition active:scale-95 flex items-center gap-1.5 sm:gap-2 cursor-pointer backdrop-blur-md"
        >
          <Share2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-pink-400" />
          <span>{t.storyShareBtn}</span>
        </button>
      </div>

      {/* FEATURED HERO SPOTLIGHT SECTION */}
      {featuredGames.length > 0 && (
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Flame className="w-6 h-6 text-amber-400 animate-bounce" />
          <h2 className="text-xl font-black tracking-wide text-white">
            {t.featuredTitle}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {featuredGames.map((g) => {
            const gt = t.games[g.gameType];
            return (
            <motion.div
              key={g.gameType}
              whileHover={{ scale: 1.02, y: -4 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onOpenModeSelect(g.gameType)}
              className={`bg-gradient-to-br ${g.heroGradient} backdrop-blur-xl border-2 ${g.cardBorder} rounded-3xl p-6 transition-all shadow-2xl ${g.glowColor} relative overflow-hidden group cursor-pointer flex flex-col justify-between min-h-[220px]`}
            >
              {/* Background Ambient Glow */}
              <div 
                className="absolute -right-16 -top-16 w-44 h-44 rounded-full blur-3xl pointer-events-none opacity-30 group-hover:opacity-60 transition-opacity" 
                style={{ backgroundColor: g.particleColor }}
              />

              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2 rounded-2xl bg-slate-950/90 border border-white/20 flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                    <GameIcon gameType={g.gameType} size="lg" />
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenRules(g.gameType);
                      }}
                      className="px-3 py-1.5 rounded-full bg-slate-950/80 hover:bg-slate-800 text-slate-300 border border-white/20 text-xs font-bold transition flex items-center gap-1 cursor-pointer"
                      title={t.rulesBtn}
                    >
                      <HelpCircle className="w-3.5 h-3.5 text-amber-400" />
                      <span>{t.rulesBtn}</span>
                    </button>
                    
                    <span className={`text-xs font-black uppercase tracking-wider px-3 py-1.5 rounded-full border ${g.badgeBg} shadow-md`}>
                      {gt?.badge || g.badge}
                    </span>
                  </div>
                </div>

                <h3 className={`text-2xl font-black text-white mb-2 group-hover:${g.accentText} transition-colors tracking-wide`}>
                  {gt?.title || g.georgianTitle}
                </h3>

                <p className="text-xs text-slate-300 leading-relaxed mb-6">
                  {gt?.description || g.description}
                </p>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-white/10 text-xs">
                <span className="text-slate-300 font-bold flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-purple-400" />
                  {gt?.players || g.players}
                </span>

                <div className={`px-5 py-2.5 rounded-2xl bg-gradient-to-r ${g.buttonGradient} font-black flex items-center gap-2 group-hover:translate-x-1 transition-transform text-xs shadow-lg`}>
                  <span>{t.playBtn}</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </motion.div>
          );
          })}
        </div>
      </section>
      )}

      {/* CATEGORIZED SECTIONS */}
      {categories.map((cat) => {
        const categoryGames = filteredGames.filter(g => g.categoryGroup === cat.key && !g.isFeatured);
        if (categoryGames.length === 0) return null;

        return (
          <section key={cat.key} className="space-y-4">
            {/* Category Section Header */}
            <div className={`bg-gradient-to-r ${cat.color} border rounded-2xl p-4 flex items-center gap-3 backdrop-blur-md`}>
              <div className="p-2 rounded-xl bg-slate-950/80 border border-white/10 shadow-md">
                {cat.icon}
              </div>
              <div>
                <h3 className="text-base font-extrabold text-white tracking-wide">
                  {cat.title}
                </h3>
                <p className="text-xs text-slate-400">
                  {cat.subtitle}
                </p>
              </div>
            </div>

            {/* Category Games Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {categoryGames.map((g) => {
                const gt = t.games[g.gameType];
                return (
                <motion.div
                  key={g.gameType}
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => onOpenModeSelect(g.gameType)}
                  className={`bg-slate-900/90 backdrop-blur-md border ${g.cardBorder} rounded-3xl p-5 transition-all shadow-xl ${g.glowColor} flex flex-col justify-between relative overflow-hidden group cursor-pointer`}
                >
                  {/* Ambient particle blur */}
                  <div 
                    className="absolute -right-10 -top-10 w-28 h-28 rounded-full blur-2xl pointer-events-none opacity-20 group-hover:opacity-40 transition-opacity" 
                    style={{ backgroundColor: g.particleColor }}
                  />

                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div className="p-1.5 rounded-xl bg-slate-950/80 border border-white/10 flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
                        <GameIcon gameType={g.gameType} size="md" />
                      </div>

                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onOpenRules(g.gameType);
                          }}
                          className="px-2 py-1 rounded-full bg-slate-950/80 hover:bg-slate-800 text-slate-400 hover:text-white border border-white/10 text-[10px] font-bold transition flex items-center gap-1 cursor-pointer"
                          title={t.rulesBtn}
                        >
                          <HelpCircle className="w-3 h-3 text-purple-400" />
                          <span>{t.rulesBtn}</span>
                        </button>

                        <span className={`text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full border ${g.badgeBg}`}>
                          {gt?.badge || g.badge}
                        </span>
                      </div>
                    </div>

                    <h4 className={`text-lg font-black text-white mb-1 group-hover:${g.accentText} transition-colors`}>
                      {gt?.title || g.georgianTitle}
                    </h4>

                    <p className="text-xs text-slate-400 leading-relaxed mb-4">
                      {gt?.description || g.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-slate-800/80 text-xs">
                    <span className="text-slate-400 font-semibold flex items-center gap-1 text-[11px]">
                      <Users className="w-3.5 h-3.5 text-purple-400" />
                      {gt?.players || g.players}
                    </span>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenModeSelect(g.gameType);
                      }}
                      className={`px-3 py-1.5 rounded-xl bg-gradient-to-r ${g.buttonGradient} font-bold flex items-center gap-1 group-hover:translate-x-1 transition-transform cursor-pointer text-xs shadow-md`}
                    >
                      <span>{t.playShortBtn}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </motion.div>
              );
              })}
            </div>
          </section>
        );
      })}

      {/* Custom Words Section CTA */}
      <div className="bg-gradient-to-r from-slate-900 via-purple-950/50 to-slate-900 border border-purple-500/30 rounded-3xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl backdrop-blur-xl">
        <div>
          <h4 className="font-extrabold text-lg text-white mb-1 flex items-center gap-2">
            <span>{t.customWordsTitle}</span>
          </h4>
          <p className="text-xs text-slate-300 leading-relaxed">
            {t.customWordsSubtitle}
          </p>
        </div>

        <button
          id="catalog-custom-words-btn"
          onClick={onOpenCustomWords}
          className="px-6 py-3.5 bg-purple-600 hover:bg-purple-500 text-white font-black rounded-2xl text-xs flex items-center gap-2 shadow-lg shadow-purple-900/40 transition whitespace-nowrap cursor-pointer active:scale-95"
        >
          <PlusCircle className="w-4 h-4" />
          <span>{t.customWordsBtn}</span>
        </button>
      </div>

    </div>
  );
};

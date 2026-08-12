import React from 'react';
import { Sparkles, Share2, Download, X } from 'lucide-react';
import { useGameStore } from '../store/useGameStore';
import { GameIcon } from './GameIcons';
import { downloadStoryCard, shareStoryCard, StoryExporterData } from '../utils/storyExporter';

interface ViralStoryCardModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ViralStoryCardModal: React.FC<ViralStoryCardModalProps> = ({ isOpen, onClose }) => {
  const { config, players } = useGameStore();

  if (!isOpen) return null;

  const topPlayer = players.length > 0
    ? [...players].sort((a, b) => b.score - a.score)[0]
    : null;

  const storyData: StoryExporterData = {
    gameTitle: config.gameType || 'PARTY PASS',
    winnerName: topPlayer ? topPlayer.name : 'წვეულების გუნდი 🥳',
    scoreText: topPlayer ? `${topPlayer.score} ქულა` : 'MVP რაუნდი',
    gameBadge: `GEORGIAN PARTY GAME 🍷`,
    tagline: topPlayer ? `${topPlayer.name} - საღამოს მთავარი ლეგენდა! 👑` : 'დაუვიწყარი წვეულება sufra.fun-ზე! 🚀'
  };

  const handleDownload = () => {
    downloadStoryCard(storyData, `sufra-fun-${config.gameType || 'story'}.png`);
  };

  const handleShare = async () => {
    await shareStoryCard(storyData);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4">
      <div className="w-full max-w-sm bg-slate-900 border border-slate-800 rounded-3xl p-5 text-center text-white relative shadow-2xl overflow-hidden flex flex-col items-center">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-xl bg-slate-800/80 z-10 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <h3 className="text-sm font-black text-amber-300 uppercase tracking-wider mb-3 flex items-center gap-1.5">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>Instagram Story ბარათი</span>
        </h3>

        {/* 1080x1920 Vertical Story Card Preview */}
        <div
          className="w-full aspect-[9/16] bg-gradient-to-b from-slate-950 via-purple-950 to-slate-950 border-2 border-purple-500/40 rounded-2xl p-6 flex flex-col justify-between items-center text-center shadow-2xl relative overflow-hidden my-2"
        >
          {/* Top Branding */}
          <div className="pt-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-900/60 border border-purple-500/40 text-purple-300 text-[10px] font-black tracking-widest uppercase">
              <Sparkles className="w-3 h-3 text-amber-400" />
              <span>PARTY PASS GEORGIA</span>
            </div>
            <h2 className="text-xl font-black mt-2 bg-gradient-to-r from-purple-200 via-pink-200 to-amber-200 bg-clip-text text-transparent uppercase tracking-tight">
              {config.gameType || 'წვეულება'}
            </h2>
          </div>

          {/* Winner Showcase */}
          <div className="my-auto space-y-3 w-full">
            <div className="w-20 h-20 mx-auto rounded-3xl bg-gradient-to-tr from-amber-400 via-orange-500 to-pink-500 p-0.5 shadow-2xl shadow-amber-500/30 flex items-center justify-center">
              <div className="w-full h-full bg-slate-950 rounded-[22px] flex items-center justify-center">
                <GameIcon gameType={config.gameType || 'ALIAS'} size="lg" />
              </div>
            </div>

            {topPlayer ? (
              <div>
                <span className="text-[10px] text-amber-400 font-extrabold uppercase tracking-widest">
                  საღამოს გამარჯვებული 👑
                </span>
                <h1 className="text-2xl font-black text-white mt-0.5">{topPlayer.name}</h1>
                <p className="text-xs text-slate-300 font-bold mt-1">
                  ქულა: <span className="text-amber-300 font-black">{topPlayer.score}</span>
                </p>
              </div>
            ) : (
              <div>
                <span className="text-xs text-purple-300 font-extrabold">
                  დაუვიწყარი წვეულების საღამო! 🥳
                </span>
              </div>
            )}
          </div>

          {/* Bottom Call to Action */}
          <div className="pb-2 w-full border-t border-purple-900/50 pt-3">
            <p className="text-[11px] font-bold text-slate-300">
              ითამაშეთ თქვენც მეგობრებთან ერთად! 👇
            </p>
            <span className="text-[10px] font-mono text-purple-400 font-extrabold block mt-0.5">
              sufra.fun
            </span>
          </div>
        </div>

        {/* Action Buttons: Share & Download */}
        <div className="w-full flex gap-2 mt-3">
          <button
            onClick={handleShare}
            className="flex-1 py-3 bg-gradient-to-r from-purple-600 via-pink-600 to-amber-500 hover:from-purple-500 hover:to-amber-400 text-white font-black text-xs rounded-2xl shadow-lg transition active:scale-95 flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Share2 className="w-4 h-4" />
            <span>Story-ში გაზიარება 📸</span>
          </button>
          
          <button
            onClick={handleDownload}
            className="py-3 px-4 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs rounded-2xl border border-slate-700 transition active:scale-95 flex items-center justify-center gap-1.5 cursor-pointer"
            title="სურათის გადმოწერა"
          >
            <Download className="w-4 h-4" />
            <span>გადმოწერა 📥</span>
          </button>
        </div>
      </div>
    </div>
  );
};

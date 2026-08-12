import React from 'react';
import { Trophy, Award, Crown, Flame, Share2, RefreshCw, X, Sparkles, Star } from 'lucide-react';
import { useGameStore } from '../store/useGameStore';

interface PostGameAwardsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onRestart: () => void;
}

export const PostGameAwardsModal: React.FC<PostGameAwardsModalProps> = ({ isOpen, onClose, onRestart }) => {
  if (!isOpen) return null;

  const { players, getPostGameAwards, config } = useGameStore();
  const sortedPlayers = [...players].sort((a, b) => b.score - a.score);
  const awards = getPostGameAwards();

  const handleShareStory = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Sufra.fun - წვეულების ჩემპიონი 🏆',
        text: `🔥 sufra.fun-ზე ${sortedPlayers[0]?.name || 'ჩვენ'}-მა მოიგო ${config.gameType}! შემოგვიერთდით sufra.fun-ზე! 🎉`,
        url: 'https://sufra.fun'
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(`🔥 sufra.fun-ზე ${sortedPlayers[0]?.name || 'ჩვენ'}-მა მოიგო ${config.gameType}! შემოგვიერთდით: https://sufra.fun`);
      alert('📋 ტექსტი დაკოპირდა! გააზიარე Instagram/TikTok Story-ში!');
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-xl animate-fade-in">
      <div className="relative w-full max-w-lg bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Glow Ambient */}
        <div className="absolute -top-24 -left-24 w-60 h-60 bg-amber-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-60 h-60 bg-purple-500/20 rounded-full blur-3xl pointer-events-none" />

        <div className="flex items-center justify-between border-b border-slate-800/80 pb-4 mb-4">
          <div className="flex items-center gap-2">
            <Trophy className="w-7 h-7 text-amber-400 animate-bounce" />
            <h2 className="text-2xl font-black tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-rose-300 to-purple-300">
              ფინალური დაჯილდოება
            </h2>
          </div>
          <button
            onClick={() => {
              useGameStore.getState().resetToCatalog();
              onClose();
            }}
            className="p-2 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-y-auto space-y-6 pr-1 custom-scrollbar">
          {/* 3D Animated Podium */}
          <div className="pt-8 pb-4 flex items-end justify-center gap-3 sm:gap-4 border-b border-slate-800/60">
            {/* 2nd Place */}
            {sortedPlayers[1] && (
              <div className="flex flex-col items-center animate-slide-up" style={{ animationDelay: '0.1s' }}>
                <div className="text-center mb-2">
                  <span className="text-xs font-black text-slate-400 block truncate max-w-[80px]">
                    {sortedPlayers[1].name}
                  </span>
                  <span className="text-xs font-mono font-bold text-amber-400">
                    {sortedPlayers[1].score} ქ
                  </span>
                </div>
                <div className="w-20 sm:w-24 h-28 bg-gradient-to-t from-slate-800 to-slate-700 rounded-t-2xl border-t-4 border-slate-400 flex flex-col items-center justify-center shadow-lg">
                  <span className="text-3xl font-black text-slate-300">2</span>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">ვერცხლი</span>
                </div>
              </div>
            )}

            {/* 1st Place (Crown Winner) */}
            {sortedPlayers[0] && (
              <div className="flex flex-col items-center animate-slide-up">
                <Crown className="w-8 h-8 text-amber-400 animate-pulse mb-1" />
                <div className="text-center mb-2">
                  <span className="text-sm font-black text-amber-300 block truncate max-w-[90px]">
                    {sortedPlayers[0].name}
                  </span>
                  <span className="text-sm font-mono font-black text-amber-400">
                    {sortedPlayers[0].score} ქ
                  </span>
                </div>
                <div className="w-24 sm:w-28 h-36 bg-gradient-to-t from-amber-600 via-amber-500 to-yellow-400 rounded-t-2xl border-t-4 border-amber-300 flex flex-col items-center justify-center shadow-2xl shadow-amber-500/20">
                  <span className="text-4xl font-black text-slate-950">1</span>
                  <span className="text-xs font-black text-slate-950 uppercase tracking-widest">ჩემპიონი</span>
                </div>
              </div>
            )}

            {/* 3rd Place */}
            {sortedPlayers[2] && (
              <div className="flex flex-col items-center animate-slide-up" style={{ animationDelay: '0.2s' }}>
                <div className="text-center mb-2">
                  <span className="text-xs font-black text-slate-400 block truncate max-w-[80px]">
                    {sortedPlayers[2].name}
                  </span>
                  <span className="text-xs font-mono font-bold text-amber-400">
                    {sortedPlayers[2].score} ქ
                  </span>
                </div>
                <div className="w-20 sm:w-24 h-20 bg-gradient-to-t from-slate-900 to-amber-900/60 rounded-t-2xl border-t-4 border-amber-700 flex flex-col items-center justify-center shadow-lg">
                  <span className="text-2xl font-black text-amber-600">3</span>
                  <span className="text-[10px] font-bold text-amber-600 uppercase tracking-widest">ბრინჯაო</span>
                </div>
              </div>
            )}
          </div>

          {/* Badges & Nominations */}
          <div>
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-1.5">
              <Award className="w-4 h-4 text-purple-400" />
              <span>სუფრის სპეციალური ნომინაციები</span>
            </h3>

            <div className="space-y-2.5">
              {awards.map((award, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl p-2 rounded-xl bg-slate-900 border border-slate-800 shadow-md">
                      {award.badge}
                    </span>
                    <div>
                      <span className="text-sm font-black text-white block">{award.title}</span>
                      <span className="text-xs text-slate-400 font-medium">{award.reason}</span>
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-xl bg-amber-400/10 border border-amber-400/30 text-amber-300 text-xs font-bold whitespace-nowrap">
                    {award.winnerName}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Action Controls */}
        <div className="pt-4 mt-4 border-t border-slate-800 grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3">
          <button
            onClick={handleShareStory}
            className="py-3 px-3 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-black text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-lg transition active:scale-95 cursor-pointer"
          >
            <Share2 className="w-4 h-4" />
            <span>Story 📸</span>
          </button>

          <button
            onClick={() => {
              useGameStore.getState().resetToCatalog();
              onClose();
            }}
            className="py-3 px-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-black text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-lg transition active:scale-95 cursor-pointer border border-slate-700"
          >
            <span>🏠 კატალოგი</span>
          </button>

          <button
            onClick={() => {
              onRestart();
              onClose();
            }}
            className="col-span-2 sm:col-span-1 py-3 px-3 rounded-2xl bg-gradient-to-r from-amber-500 to-rose-500 hover:from-amber-400 hover:to-rose-400 text-slate-950 font-black text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-lg transition active:scale-95 cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" />
            <span>თავიდან 🔄</span>
          </button>
        </div>
      </div>
    </div>
  );
};

import React from 'react';
import { Smartphone, CheckCircle, LogOut, Sparkles, Users } from 'lucide-react';
import { useGameStore } from '../store/useGameStore';

export const JoinedRoomBanner: React.FC = () => {
  const { joinedRoomCode, players, leaveRoom, gamePhase, config } = useGameStore();

  if (!joinedRoomCode) return null;

  const currentPlayer = players[players.length - 1] || { name: 'მოთამაშე' };

  return (
    <div className="w-full bg-gradient-to-r from-purple-900 via-indigo-900 to-amber-900 border-b border-purple-500/40 text-white px-4 py-2.5 shadow-xl flex items-center justify-between text-xs animate-in slide-in-from-top duration-300">
      
      {/* Left: Connected status */}
      <div className="flex items-center gap-2.5">
        <div className="relative">
          <Smartphone className="w-5 h-5 text-amber-300" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-slate-900 absolute -bottom-0.5 -right-0.5 animate-pulse"></span>
        </div>

        <div>
          <div className="flex items-center gap-1.5 font-black text-white">
            <span>სუფრა: <strong className="text-amber-300 font-extrabold">{joinedRoomCode}</strong></span>
            <span className="text-[10px] bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 px-1.5 py-0.2 rounded-full font-bold">● LIVE</span>
          </div>
          <p className="text-[11px] text-purple-200">
            შენი სახელი: <strong className="text-amber-300 font-black">{currentPlayer.name}</strong> • {gamePhase === 'CATALOG' ? 'ელოდე თამაშის დაწყებას...' : `თამაში: ${config.gameType}`}
          </p>
        </div>
      </div>

      {/* Right: Leave Button & Players Counter */}
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-1 text-[11px] font-extrabold text-amber-300 bg-slate-950/70 px-2.5 py-1 rounded-xl border border-purple-500/40 shadow-sm">
          <Users className="w-3.5 h-3.5 text-amber-400" />
          <span>{players.length} კაცი</span>
        </div>

        <button
          onClick={leaveRoom}
          className="px-2 py-1 rounded-xl bg-red-500/20 hover:bg-red-500/40 text-red-300 border border-red-500/40 font-bold transition flex items-center gap-1 text-[11px] cursor-pointer"
          title="ოთახიდან გამოსვლა"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">გამოსვლა</span>
        </button>
      </div>

    </div>
  );
};

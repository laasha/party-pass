import React from 'react';
import { motion } from 'motion/react';
import { Smartphone, Eye, ArrowRight, ShieldCheck } from 'lucide-react';
import { Player } from '../types';
import { Haptics } from '../utils/haptics';

interface PassPhoneModalProps {
  player: Player;
  onReady: () => void;
}

export const PassPhoneModal: React.FC<PassPhoneModalProps> = ({ player, onReady }) => {
  const handleReadyClick = () => {
    Haptics.passPhone();
    onReady();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="w-full max-w-sm bg-slate-900 border border-slate-800 rounded-3xl p-6 text-center text-white shadow-2xl relative overflow-hidden"
      >
        {/* Glow backdrop */}
        <div 
          className="absolute -top-24 -left-24 w-48 h-48 rounded-full blur-3xl opacity-30 pointer-events-none"
          style={{ backgroundColor: player.avatarColor || '#8B5CF6' }}
        />

        {/* Icon */}
        <div className="w-20 h-20 mx-auto mb-4 rounded-3xl bg-slate-800/80 border border-slate-700/80 flex items-center justify-center relative shadow-inner">
          <Smartphone className="w-10 h-10 text-purple-400 animate-bounce" />
          <div className="absolute -bottom-1 -right-1 bg-amber-500 p-1.5 rounded-full text-slate-950">
            <ShieldCheck className="w-4 h-4" />
          </div>
        </div>

        {/* Text */}
        <span className="text-xs font-bold uppercase tracking-wider text-purple-400 block mb-1">
          გადაეცი ტელეფონი
        </span>

        <h2 
          className="text-3xl font-extrabold mb-3 tracking-tight"
          style={{ color: player.avatarColor || '#F3F4F6' }}
        >
          {player.name}
        </h2>

        <p className="text-xs text-slate-400 mb-6 leading-relaxed">
          დარწმუნდი, რომ სხვა მოთამაშეები არ უყურებენ ეკრანს. დააჭირე ღილაკს როლის სანახავად.
        </p>

        {/* Ready Button */}
        <button
          id="pass-phone-ready-btn"
          onClick={handleReadyClick}
          className="w-full py-3.5 px-6 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-extrabold rounded-2xl shadow-lg shadow-purple-600/30 transition active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
        >
          <span>მზად ვარ, მაჩვენე როლი</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </motion.div>
    </div>
  );
};

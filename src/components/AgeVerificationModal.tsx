import React, { useState, useEffect } from 'react';
import { ShieldAlert, Check, X } from 'lucide-react';

interface AgeVerificationModalProps {
  isOpen: boolean;
  onConfirm: () => void;
  onDecline: () => void;
}

export const AgeVerificationModal: React.FC<AgeVerificationModalProps> = ({
  isOpen,
  onConfirm,
  onDecline
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-xl flex items-center justify-center p-4">
      <div className="w-full max-w-sm bg-slate-900 border-2 border-red-500/50 rounded-3xl p-6 text-center text-white relative shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
        
        {/* Icon */}
        <div className="w-16 h-16 mx-auto rounded-3xl bg-gradient-to-tr from-red-600 via-rose-600 to-amber-500 p-0.5 shadow-xl shadow-red-900/40 mb-4 flex items-center justify-center">
          <div className="w-full h-full bg-slate-950 rounded-[22px] flex items-center justify-center">
            <ShieldAlert className="w-8 h-8 text-red-500 animate-pulse" />
          </div>
        </div>

        {/* Title & Warning */}
        <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-red-500/20 text-red-400 border border-red-500/40">
          🔞 ასაკობრივი შეზღუდვა
        </span>

        <h2 className="text-xl font-black text-white mt-3 mb-2">
          ხართ თუ არა 18+ წლის?
        </h2>

        <p className="text-xs text-slate-400 mb-6 leading-relaxed">
          ეს რეჟიმი შეიცავს თამამ, გულახდილ და ალკოჰოლურ შეკითხვებს წვეულებისთვის. გააგრძელეთ მხოლოდ იმ შემთხვევაში, თუ ხართ სრულწლოვანი.
        </p>

        {/* Action Buttons */}
        <div className="space-y-2.5">
          <button
            onClick={onConfirm}
            className="w-full py-3.5 bg-gradient-to-r from-red-600 via-rose-600 to-amber-500 hover:from-red-500 hover:to-amber-400 text-white font-black text-xs rounded-2xl shadow-lg shadow-red-900/40 transition active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
          >
            <Check className="w-4 h-4" />
            <span>დიახ, ვარ 18+ წლის (გაგრძელება)</span>
          </button>

          <button
            onClick={onDecline}
            className="w-full py-3 bg-slate-800 hover:bg-slate-700 text-slate-400 font-bold text-xs rounded-2xl transition cursor-pointer"
          >
            არა, უკან დაბრუნება
          </button>
        </div>

      </div>
    </div>
  );
};

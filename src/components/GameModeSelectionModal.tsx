import React from 'react';
import { Smartphone, Users, QrCode, ArrowRight, X, Sparkles } from 'lucide-react';
import { GameType } from '../types';

interface GameModeSelectionModalProps {
  isOpen: boolean;
  gameType: GameType | null;
  onClose: () => void;
  onSelectOnePhone: () => void;
  onSelectMultiPhone: () => void;
}

export const GameModeSelectionModal: React.FC<GameModeSelectionModalProps> = ({
  isOpen,
  gameType,
  onClose,
  onSelectOnePhone,
  onSelectMultiPhone
}) => {
  if (!isOpen || !gameType) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-slate-900 border border-amber-500/40 rounded-3xl p-6 text-white relative shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-xl bg-slate-800/80 transition cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="text-center mb-6">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 flex items-center justify-center shadow-lg shadow-amber-500/20 mb-3 text-2xl">
            🍷
          </div>
          <h3 className="text-xl font-black bg-gradient-to-r from-amber-300 via-rose-200 to-purple-300 bg-clip-text text-transparent">
            როგორ გსურთ თამაში? 🎲
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            აირჩიეთ წვეულებისთვის მოსახერხებელი რეჟიმი:
          </p>
        </div>

        {/* Mode Cards */}
        <div className="space-y-3 mb-4">
          
          {/* 1 Phone Pass Around Card */}
          <button
            onClick={() => {
              onSelectOnePhone();
              onClose();
            }}
            className="w-full p-4 rounded-2xl bg-slate-950 hover:bg-slate-800/90 border border-slate-700 hover:border-amber-500/50 text-left transition active:scale-[0.98] group cursor-pointer flex items-center gap-4"
          >
            <div className="w-12 h-12 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 shrink-0 group-hover:scale-110 transition-transform">
              <Smartphone className="w-6 h-6" />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <h4 className="font-extrabold text-sm text-white group-hover:text-amber-300 transition-colors">
                  📱 1 ტელეფონით (Pass the Phone)
                </h4>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-amber-950 text-amber-400 border border-amber-800 tracking-normal">
                  კლასიკური
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                ტელეფონი გადადის ხელიდან ხელში. იდეალურია 2-6 კაციანი სუფრისთვის!
              </p>
            </div>
          </button>

          {/* Multi-Phone Room Card */}
          <button
            onClick={() => {
              onSelectMultiPhone();
              onClose();
            }}
            className="w-full p-4 rounded-2xl bg-gradient-to-r from-purple-950/60 via-slate-950 to-indigo-950/60 hover:from-purple-900/60 hover:to-indigo-900/60 border border-purple-500/40 hover:border-purple-400 text-left transition active:scale-[0.98] group cursor-pointer flex items-center gap-4"
          >
            <div className="w-12 h-12 rounded-xl bg-purple-500/20 border border-purple-500/40 flex items-center justify-center text-purple-300 shrink-0 group-hover:scale-110 transition-transform">
              <QrCode className="w-6 h-6" />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <h4 className="font-extrabold text-sm text-white group-hover:text-purple-300 transition-colors">
                  📲 ყველა თავისი ტელეფონით (QR)
                </h4>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-purple-900 text-purple-200 border border-purple-700 flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-amber-400" />
                  ონლაინ/QR
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                დაასკანერეთ QR კოდი. თითოეული მეგობარი თავის ეკრანს უყურებს!
              </p>
            </div>
          </button>

        </div>

      </div>
    </div>
  );
};

import React from 'react';
import { X, Beer, Heart, Sparkles, Check, ExternalLink } from 'lucide-react';
import { useState } from 'react';

interface BuyTamadaDrinkModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BuyTamadaDrinkModal: React.FC<BuyTamadaDrinkModalProps> = ({ isOpen, onClose }) => {
  const [selectedAmount, setSelectedAmount] = useState<number>(5);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-slate-900 border border-amber-500/40 rounded-3xl p-6 max-w-sm w-full shadow-2xl text-white relative text-center space-y-4">
        
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-950/80 border border-amber-500/40 text-amber-300 text-xs font-bold">
          <Beer className="w-4 h-4 text-amber-400" />
          <span>ყანწი თამადას / დეველოპერს 🍺</span>
        </div>

        <div>
          <h3 className="text-xl font-extrabold text-white">გაუმარჯოს თამადას!</h3>
          <p className="text-xs text-slate-300 mt-1">
            მოგწონთ SUFRA? მხარი დაუჭირეთ პროექტის განვითარებას და აჩუქეთ თამადას 1 ჭიქა/ლუდი.
          </p>
        </div>

        {/* Preset Amounts */}
        <div className="grid grid-cols-3 gap-2 py-2">
          {[3, 5, 10].map((amt) => (
            <button
              key={amt}
              onClick={() => setSelectedAmount(amt)}
              className={`py-3 rounded-2xl border text-center transition font-black text-sm cursor-pointer ${
                selectedAmount === amt
                  ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-md shadow-amber-500/20'
                  : 'bg-slate-800 text-amber-300 border-slate-700 hover:bg-slate-700'
              }`}
            >
              {amt} ₾ 🍺
            </button>
          ))}
        </div>

        {/* Action button */}
        <a
          href="https://flitt.com"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-black text-xs transition flex items-center justify-center gap-2 shadow-lg cursor-pointer block"
        >
          <Heart className="w-4 h-4 text-rose-950 fill-rose-950" />
          <span>მხარდაჭერა ({selectedAmount} ₾)</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>

      </div>
    </div>
  );
};

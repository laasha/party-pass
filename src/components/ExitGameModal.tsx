import React from 'react';
import { LogOut, X } from 'lucide-react';
import { useGameStore } from '../store/useGameStore';

interface ExitGameModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ExitGameModal: React.FC<ExitGameModalProps> = ({ isOpen, onClose }) => {
  const { resetToCatalog } = useGameStore();

  if (!isOpen) return null;

  const handleConfirmExit = () => {
    resetToCatalog();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="w-full max-w-sm bg-slate-900 border border-slate-800 rounded-3xl p-6 text-center text-white relative shadow-2xl overflow-hidden">
        
        {/* Icon */}
        <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-tr from-red-500 to-rose-600 flex items-center justify-center shadow-lg mb-3">
          <LogOut className="w-7 h-7 text-white" />
        </div>

        {/* Title & Desc */}
        <h2 className="text-xl font-black text-white mb-2">
          თამაშის შეწყვეტა? 🚪
        </h2>
        <p className="text-xs text-slate-400 mb-6 leading-relaxed">
          ნამდვილად გსურთ მთავარ მენიუში დაბრუნება? მიმდინარე რაუნდის პროგრესი წაიშლება!
        </p>

        {/* Buttons */}
        <div className="flex items-center gap-3">
          <button
            onClick={onClose}
            className="flex-1 py-3 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold rounded-2xl text-xs transition cursor-pointer"
          >
            გაგრძელება
          </button>
          <button
            onClick={handleConfirmExit}
            className="flex-1 py-3 bg-red-600 hover:bg-red-500 text-white font-extrabold rounded-2xl text-xs shadow-lg shadow-red-900/30 transition cursor-pointer"
          >
            დიახ, გასვლა
          </button>
        </div>

      </div>
    </div>
  );
};

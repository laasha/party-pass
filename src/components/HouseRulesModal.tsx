import React, { useState } from 'react';
import { Scroll, Beer, AlertTriangle, Check, X } from 'lucide-react';

interface HouseRulesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const HouseRulesModal: React.FC<HouseRulesModalProps> = ({ isOpen, onClose }) => {
  const [shotPenalty, setShotPenalty] = useState(1);
  const [hesitationSips, setHesitationSips] = useState(2);
  const [passDirection, setPassDirection] = useState<'left' | 'right'>('left');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-slate-900 border border-amber-500/40 rounded-3xl p-6 text-white relative shadow-2xl overflow-hidden">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-xl bg-slate-800/80"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 mb-5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-600 flex items-center justify-center text-slate-950 shadow-lg font-black text-xl">
            <Scroll className="w-6 h-6 text-slate-950" />
          </div>
          <div>
            <h2 className="text-xl font-black text-white">📜 სახლის წესები (House Rules)</h2>
            <p className="text-xs text-slate-400">მოარგეთ წვეულების სასმელის/ჯარიმის წესები</p>
          </div>
        </div>

        {/* Rules Config List */}
        <div className="space-y-4 bg-slate-950/60 p-4 rounded-2xl border border-slate-800 mb-6 text-xs">
          
          {/* Shot Penalty Rule */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Beer className="w-4 h-4 text-amber-400" />
              <span>წაგების/შეცდომის ჯარიმა:</span>
            </div>
            <select
              value={shotPenalty}
              onChange={(e) => setShotPenalty(Number(e.target.value))}
              className="bg-slate-800 border border-slate-700 rounded-xl px-3 py-1.5 font-bold text-amber-300 focus:outline-none"
            >
              <option value={1}>1 შოტი 🍺</option>
              <option value={2}>2 შოტი 🍺🍺</option>
              <option value={3}>3 ყლუპი 🥤</option>
            </select>
          </div>

          {/* Hesitation Rule */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-rose-400" />
              <span>დაყოვნების/ფიქრის ჯარიმა:</span>
            </div>
            <select
              value={hesitationSips}
              onChange={(e) => setHesitationSips(Number(e.target.value))}
              className="bg-slate-800 border border-slate-700 rounded-xl px-3 py-1.5 font-bold text-slate-200 focus:outline-none"
            >
              <option value={1}>1 ყლუპი</option>
              <option value={2}>2 ყლუპი</option>
              <option value={5}>5 წამიანი ტაიმერი</option>
            </select>
          </div>

          {/* Pass Direction */}
          <div className="flex items-center justify-between">
            <span>ტელეფონის გადაცემის მიმართულება:</span>
            <button
              onClick={() => setPassDirection(passDirection === 'left' ? 'right' : 'left')}
              className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-amber-300 font-bold rounded-xl border border-slate-700 transition"
            >
              {passDirection === 'left' ? '👈 მარცხნივ' : 'მარჯვნივ 👉'}
            </button>
          </div>

        </div>

        {/* Save Button */}
        <button
          onClick={onClose}
          className="w-full py-3.5 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-black text-xs rounded-2xl shadow-lg transition active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
        >
          <Check className="w-4 h-4" />
          <span>წესების შენახვა</span>
        </button>

      </div>
    </div>
  );
};

import React from 'react';
import { Volume2, X, Sparkles } from 'lucide-react';
import { useSoundEffects } from '../hooks/useSoundEffects';

interface SoundboardModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SoundboardModal: React.FC<SoundboardModalProps> = ({ isOpen, onClose }) => {
  const { playWin, playAlert, playCorrect, playWrong } = useSoundEffects();

  if (!isOpen) return null;

  const SOUND_BUTTONS = [
    { label: '👏 ხალხური ტაში', action: playWin, color: 'from-amber-500 to-rose-500' },
    { label: '🍷 ყანწის / ჭიქის ხმა', action: playCorrect, color: 'from-purple-600 to-indigo-600' },
    { label: '🥁 ქართული დოლის რიტმი', action: playWin, color: 'from-emerald-500 to-teal-600' },
    { label: '🚨 Buzzer / შეცდომა', action: playWrong, color: 'from-red-600 to-rose-700' },
    { label: '🎺 გამარჯვების ფანფარა', action: playWin, color: 'from-amber-400 to-yellow-500 text-slate-950' },
    { label: '💣 ბომბის წიკწიკი', action: playAlert, color: 'from-slate-800 to-slate-900 border border-slate-700' }
  ];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-4">
          <div className="flex items-center gap-2">
            <Volume2 className="w-6 h-6 text-amber-400 animate-pulse" />
            <h3 className="text-lg font-black text-white">სუფრის Soundboard პულტი 🎵</h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-xs font-semibold text-slate-400 mb-4 text-center">
          დააჭირეთ ღილაკებს სუფრაზე ხმოვანი ეფექტების ასაჟღერებლად! 🍷
        </p>

        <div className="grid grid-cols-2 gap-3">
          {SOUND_BUTTONS.map((btn, idx) => (
            <button
              key={idx}
              onClick={() => btn.action()}
              className={`p-4 rounded-2xl font-black text-xs bg-gradient-to-r ${btn.color} shadow-lg transition active:scale-95 cursor-pointer flex items-center justify-center text-center`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

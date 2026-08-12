import React, { useState } from 'react';
import { Dices, Play, Sparkles, X } from 'lucide-react';
import { useSettingsStore } from '../store/useSettingsStore';
import { useSoundEffects } from '../hooks/useSoundEffects';

interface PunishmentWheelModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ALL_PUNISHMENTS = [
  { text: '🍺 1 შოტის დალევა', alcohol: true },
  { text: '🥤 1 ჭიქა წვენის დალევა', alcohol: false },
  { text: '🎤 10 წამიანი სიმღერა', alcohol: false },
  { text: '💪 10 აზიდვის გაკეთება', alcohol: false },
  { text: '💃 15 წამიანი ცეკვა', alcohol: false },
  { text: '📱 ბოლო ფოტოს ჩვენება', alcohol: false },
  { text: '🍷 2 ყლუპი სასმელი', alcohol: true },
  { text: '🍪 1 ტკბილეულის ჭამა', alcohol: false },
  { text: '🙈 1 წუთი თვალდახუჭული', alcohol: false },
  { text: '🤪 სელფის გადაღება', alcohol: false }
];

export const PunishmentWheelModal: React.FC<PunishmentWheelModalProps> = ({ isOpen, onClose }) => {
  const { playFlip, playWin, vibrate } = useSoundEffects();
  const { familySafeMode } = useSettingsStore();
  const [spinning, setSpinning] = useState(false);
  const [selectedPunishment, setSelectedPunishment] = useState<string | null>(null);

  const activePunishments = ALL_PUNISHMENTS
    .filter((p) => (familySafeMode ? !p.alcohol : true))
    .map((p) => p.text);

  React.useEffect(() => {
    if (isOpen) {
      handleSpin();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSpin = () => {
    setSpinning(true);
    setSelectedPunishment(null);
    vibrate([50, 50, 100]);

    let count = 0;
    const interval = setInterval(() => {
      const randomIdx = Math.floor(Math.random() * activePunishments.length);
      setSelectedPunishment(activePunishments[randomIdx]);
      playFlip();
      count++;

      if (count >= 15) {
        clearInterval(interval);
        setSpinning(false);
        playWin();
        vibrate([100, 50, 150]);
      }
    }, 120);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="w-full max-w-sm bg-slate-900 border border-amber-500/40 rounded-3xl p-6 text-center text-white relative shadow-2xl overflow-hidden">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-xl bg-slate-800/80"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Title */}
        <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-tr from-amber-500 to-rose-600 flex items-center justify-center shadow-lg text-2xl mb-3">
          🎯
        </div>
        <h2 className="text-xl font-black bg-gradient-to-r from-amber-300 to-rose-400 bg-clip-text text-transparent">
          ჯარიმების რულეტკა 🎯
        </h2>
        <p className="text-xs text-slate-400 mt-1 mb-5">
          უარი თქვით დავალებაზე? დაატრიალეთ რულეტკა და შეასრულეთ სასჯელი!
        </p>

        {/* Display */}
        <div className="my-5 min-h-[120px] flex items-center justify-center p-4 rounded-2xl bg-slate-950/80 border border-slate-800">
          {selectedPunishment ? (
            <span className="text-lg font-black text-amber-300 animate-pulse">{selectedPunishment}</span>
          ) : (
            <span className="text-xs text-slate-500 font-bold">დააჭირეთ დატრიალებას!</span>
          )}
        </div>

        {/* Action */}
        <button
          onClick={handleSpin}
          disabled={spinning}
          className="w-full py-3.5 bg-gradient-to-r from-amber-500 to-rose-600 hover:from-amber-400 hover:to-rose-500 text-slate-950 font-black text-xs rounded-2xl shadow-lg transition active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
        >
          <Dices className={`w-4 h-4 ${spinning ? 'animate-spin' : ''}`} />
          <span>{spinning ? 'ტრიალებს...' : 'რულეტკის დატრიალება 🎯'}</span>
        </button>

      </div>
    </div>
  );
};

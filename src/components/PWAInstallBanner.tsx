import React, { useState, useEffect } from 'react';
import { Download, Wifi, CheckCircle, X } from 'lucide-react';

export const PWAInstallBanner: React.FC = () => {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    const handler = (e: any) => {
      e.preventDefault();
      setDeferredPrompt(e);
      (window as any).deferredPWAInstallPrompt = e;
      setShowBanner(true);
    };

    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setShowBanner(false);
    }
    setDeferredPrompt(null);
  };

  if (!showBanner) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 max-w-xs bg-slate-900/95 border border-purple-500/50 backdrop-blur-xl p-3 rounded-2xl shadow-2xl flex items-center justify-between text-white transition-all">
      <div className="flex items-center gap-2.5">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 border border-amber-400/30 flex items-center justify-center text-lg shrink-0 shadow-md shadow-amber-500/20">
          🍷
        </div>
        <div className="text-left">
          <span className="text-[9px] font-bold text-emerald-400 uppercase tracking-widest flex items-center gap-1">
            <Wifi className="w-2.5 h-2.5" />
            100% ოფლაინ
          </span>
          <h4 className="text-[11px] font-black text-white leading-tight">დააყენე აპლიკაციად!</h4>
        </div>
      </div>

      <div className="flex items-center gap-1.5 ml-2">
        <button
          onClick={handleInstall}
          className="px-2.5 py-1.5 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-[11px] font-extrabold rounded-xl shadow-md transition active:scale-95 flex items-center gap-1 cursor-pointer shrink-0"
        >
          <Download className="w-3 h-3" />
          <span>დაყენება</span>
        </button>

        <button
          onClick={() => setShowBanner(false)}
          className="p-1 text-slate-400 hover:text-white rounded-lg cursor-pointer"
          title="დახურვა"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};

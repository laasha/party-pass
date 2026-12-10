import React, { useEffect, useState } from 'react';
import { Crown, X } from 'lucide-react';
import { useSettingsStore } from '../store/useSettingsStore';
import { useI18nStore } from '../store/useI18nStore';
import { ENABLE_PRO_BILLING } from '../config/features';

interface AdBannerProps {
  onOpenPro: () => void;
}

export const AdBanner: React.FC<AdBannerProps> = ({ onOpenPro }) => {
  const { isProUser } = useSettingsStore();
  const { t } = useI18nStore();
  const [dismissed, setDismissed] = useState(false);
  const adsenseClient = import.meta.env.VITE_ADSENSE_CLIENT as string | undefined;

  useEffect(() => {
    if (!isProUser && !dismissed && adsenseClient) {
      try {
        ((window as any).adsbygoogle = (window as any).adsbygoogle || []).push({});
      } catch (e) {
        console.log('[AdSense] Ad push init:', e);
      }
    }
  }, [isProUser, dismissed, adsenseClient]);

  // Standard mode (no billing yet) or PRO users get 100% AD-FREE experience!
  if (!ENABLE_PRO_BILLING || isProUser || dismissed) return null;

  return (
    <div className="w-full max-w-4xl mx-auto px-4 mb-4">
      <div className="bg-gradient-to-r from-slate-900 via-purple-950/40 to-slate-900 border border-amber-500/30 rounded-2xl p-3.5 text-white flex items-center justify-between gap-3 shadow-lg relative overflow-hidden">
        
        {/* AdSense Unit (when configured) or Native SUFRA PRO Promo */}
        <div className="flex-1 overflow-hidden min-h-[44px] flex items-center">
          {adsenseClient ? (
            <div className="flex items-center gap-3 w-full">
              <div className="px-2 py-0.5 rounded bg-amber-500/20 border border-amber-500/40 text-[10px] font-black text-amber-300 uppercase tracking-wider shrink-0">
                რეკლამა
              </div>
              <ins
                className="adsbygoogle block w-full text-xs font-semibold text-slate-200"
                style={{ display: 'block', minHeight: '44px' }}
                data-ad-client={adsenseClient}
                data-ad-slot={import.meta.env.VITE_ADSENSE_SLOT || '1234567890'}
                data-ad-format="auto"
                data-full-width-responsive="true"
              />
            </div>
          ) : (
            <div className="flex items-center gap-2.5 text-xs font-semibold text-slate-200">
              <span className="px-2 py-0.5 rounded bg-amber-500/20 border border-amber-500/40 text-[10px] font-black text-amber-300 uppercase tracking-wider shrink-0">
                SUFRA PRO
              </span>
              <span className="truncate">
                {t.ui.proBannerText}
              </span>
            </div>
          )}
        </div>

        {/* Action: Upgrade to PRO to Remove Ads */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={onOpenPro}
            className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-rose-500 hover:from-amber-400 hover:to-rose-400 text-slate-950 font-black text-[11px] flex items-center gap-1 transition active:scale-95 cursor-pointer shadow-md"
          >
            <Crown className="w-3.5 h-3.5 fill-current" />
            <span>{t.ui.proBannerBtn}</span>
          </button>

          <button
            onClick={() => setDismissed(true)}
            className="p-1 text-slate-500 hover:text-slate-300 rounded-lg hover:bg-slate-800 transition"
            title="დახურვა"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};

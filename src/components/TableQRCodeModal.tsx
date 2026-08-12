import React from 'react';
import { X, QrCode, Share2, Sparkles, Copy, Check } from 'lucide-react';
import { useState } from 'react';

interface TableQRCodeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TableQRCodeModal: React.FC<TableQRCodeModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const currentUrl = window.location.href;
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(currentUrl)}&color=d97706&bgcolor=0f172a`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(currentUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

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

        {/* Badge */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-950/80 border border-amber-500/40 text-amber-300 text-xs font-bold">
          <QrCode className="w-4 h-4 text-amber-400" />
          <span>SUFRA მაგიდის QR კოდი 🍷</span>
        </div>

        <div>
          <h3 className="text-xl font-extrabold text-white">დაასკანერე და ითამაშე!</h3>
          <p className="text-xs text-slate-300 mt-1">
            მაგიდასთან მყოფ მეგობრებს შეუძლიათ კამერით დასკანერება და SUFRA-ს მყისიერად გახსნა.
          </p>
        </div>

        {/* QR Code Container */}
        <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 inline-block shadow-inner">
          <img
            src={qrUrl}
            alt="SUFRA Table QR Code"
            className="w-48 h-48 mx-auto rounded-xl shadow-md border border-amber-500/20"
          />
        </div>

        {/* Share Action */}
        <div className="flex gap-2">
          <button
            onClick={handleCopyLink}
            className="flex-1 py-2.5 px-4 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-xs transition flex items-center justify-center gap-2 shadow-lg cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4" />
                <span>ბმული კოპირებულია!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                <span>ბმულის კოპირება</span>
              </>
            )}
          </button>
        </div>

      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Share2, Copy, Check, X, QrCode, Smartphone } from 'lucide-react';

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ShareModal: React.FC<ShareModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const appUrl = typeof window !== 'undefined' ? window.location.origin : 'https://sufra.fun';

  const handleCopy = () => {
    navigator.clipboard.writeText(appUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Party Pass — ქართული წვეულების თამაშები 🥳',
          text: 'ითამაშე იმპოსტერი, ალიასი, ქამელეონი და სხვა წვეულების თამაშები მეგობრებთან ერთად!',
          url: appUrl
        });
      } catch {
        // User cancelled or error
      }
    } else {
      handleCopy();
    }
  };

  // Google Chart QR code API for simple crisp rendering
  const qrImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(appUrl)}&color=ffffff&bgcolor=020617`;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="w-full max-w-sm bg-slate-900 border border-slate-800 rounded-3xl p-6 text-white shadow-2xl relative text-center"
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-slate-800 text-slate-400 hover:text-white flex items-center justify-center border border-slate-700 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="w-12 h-12 mx-auto rounded-2xl bg-purple-600/20 text-purple-400 flex items-center justify-center mb-3 border border-purple-500/30">
            <Share2 className="w-6 h-6" />
          </div>

          <h3 className="text-xl font-black text-white mb-1">
            გაუზიარე მეგობრებს 🥳
          </h3>
          <p className="text-xs text-slate-400 mb-5">
            დაასკანერეთ QR კოდი ტელეფონით ან გააგზავნეთ ბმული ჩატში!
          </p>

          {/* QR Code Container */}
          <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 inline-block mb-5 shadow-inner">
            <img
              src={qrImageUrl}
              alt="Party Pass QR Code"
              className="w-40 h-40 mx-auto rounded-lg"
            />
            <span className="text-[10px] text-slate-500 font-bold mt-2 block">
              📷 დაასკანერე კამერით
            </span>
          </div>

          {/* Action Buttons */}
          <div className="space-y-2">
            <a
              href={`https://api.whatsapp.com/send?text=${encodeURIComponent('შემოუერთდი ჩემს სუფრას sufra.fun-ზე! 🍷🥳 ' + appUrl)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs rounded-2xl shadow-lg shadow-emerald-900/30 flex items-center justify-center gap-2 transition active:scale-95 cursor-pointer"
            >
              <Share2 className="w-4 h-4" />
              <span>💬 გაგზავნა WhatsApp-ში</span>
            </a>

            <button
              id="native-share-btn"
              onClick={handleNativeShare}
              className="w-full py-3.5 bg-purple-600 hover:bg-purple-500 text-white font-extrabold text-xs rounded-2xl shadow-lg shadow-purple-900/30 flex items-center justify-center gap-2 transition active:scale-95 cursor-pointer"
            >
              <Share2 className="w-4 h-4" />
              <span>📱 გაზიარება (Messenger / Instagram)</span>
            </button>

            <button
              id="copy-link-btn"
              onClick={handleCopy}
              className="w-full py-3.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs rounded-2xl border border-slate-700 flex items-center justify-center gap-2 transition active:scale-95 cursor-pointer"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-slate-400" />}
              <span>{copied ? 'ბმული დაკოპირდა!' : 'ბმულის დაკოპირება'}</span>
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

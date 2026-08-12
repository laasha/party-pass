import React, { useEffect, useRef, useState } from 'react';
import { X, Camera, RefreshCw } from 'lucide-react';
import jsQR from 'jsqr';

interface QrScannerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onScan: (code: string) => void;
}

export const QrScannerModal: React.FC<QrScannerModalProps> = ({ isOpen, onClose, onScan }) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isScanning, setIsScanning] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    let stream: MediaStream | null = null;
    let animFrameId: number;

    const startCamera = async () => {
      try {
        setErrorMsg(null);
        setIsScanning(true);
        stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'environment' }
        });

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.setAttribute('playsinline', 'true');
          await videoRef.current.play();
          scanFrame();
        }
      } catch (err: any) {
        console.error('Camera permission/access error:', err);
        setErrorMsg('კამერის ჩართვა ვერ მოხერხდა. გთხოვთ მისცეთ კამერის ნებართვა ბრაუზერში.');
        setIsScanning(false);
      }
    };

    const scanFrame = () => {
      const video = videoRef.current;
      const canvas = canvasRef.current;

      if (video && canvas && video.readyState === video.HAVE_ENOUGH_DATA) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          canvas.width = video.videoWidth;
          canvas.height = video.videoHeight;
          ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

          const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
          const code = jsQR(imageData.data, imageData.width, imageData.height, {
            inversionAttempts: 'dontInvert'
          });

          if (code && code.data) {
            let extractedCode = code.data.trim();
            if (extractedCode.includes('join=')) {
              const url = new URL(extractedCode);
              extractedCode = url.searchParams.get('join') || extractedCode;
            }
            onScan(extractedCode.toUpperCase());
            onClose();
            return;
          }
        }
      }

      animFrameId = requestAnimationFrame(scanFrame);
    };

    startCamera();

    return () => {
      if (animFrameId) cancelAnimationFrame(animFrameId);
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
    };
  }, [isOpen, onScan, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4">
      <div className="w-full max-w-sm bg-slate-900 border border-amber-500/40 rounded-3xl p-5 text-white relative shadow-2xl flex flex-col items-center">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-xl bg-slate-800"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 mb-4 text-amber-300 font-extrabold text-sm">
          <Camera className="w-5 h-5" />
          <span>QR კოდის სკანერი 📷</span>
        </div>

        {errorMsg ? (
          <div className="p-4 bg-red-500/20 border border-red-500/40 rounded-2xl text-center text-xs text-red-200 mb-4">
            {errorMsg}
          </div>
        ) : (
          <div className="relative w-64 h-64 rounded-2xl overflow-hidden border-2 border-amber-400/80 shadow-inner bg-black flex items-center justify-center">
            <video ref={videoRef} className="w-full h-full object-cover" />
            <canvas ref={canvasRef} className="hidden" />

            {/* Target reticle */}
            <div className="absolute inset-8 border-2 border-dashed border-amber-300 rounded-xl pointer-events-none animate-pulse"></div>
          </div>
        )}

        <p className="text-xs text-slate-400 text-center mt-4">
          მიუშვირეთ კამერა მასპინძლის ეკრანზე გამოსახულ QR კოდს
        </p>

      </div>
    </div>
  );
};

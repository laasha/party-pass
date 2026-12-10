import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';

interface QrCodeImageProps {
  value: string;
  size?: number;
  className?: string;
}

export const QrCodeImage: React.FC<QrCodeImageProps> = ({ value, size = 160, className = 'w-36 h-36 rounded-xl' }) => {
  const [dataUrl, setDataUrl] = useState<string>('');

  useEffect(() => {
    let active = true;
    QRCode.toDataURL(value, { width: size, margin: 1 })
      .then((url) => {
        if (active) setDataUrl(url);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [value, size]);

  if (!dataUrl) {
    return (
      <div className={`${className} bg-slate-200 animate-pulse flex items-center justify-center text-[10px] font-bold text-slate-600`}>
        QR...
      </div>
    );
  }

  return <img src={dataUrl} alt="Scan Room QR Code" className={className} />;
};

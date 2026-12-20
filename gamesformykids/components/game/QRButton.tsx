'use client';
import { useState, useRef } from 'react';
import QRCode from 'react-qr-code';
import { QrCode, X, Copy, Download, Check } from 'lucide-react';
import { useEscapeKey } from '@/hooks/shared/useEscapeKey';
import { useCopyToClipboard } from '@/hooks/shared/ui/useCopyToClipboard';
import { downloadSvgAsPng } from '@/lib/utils/downloadSvgAsPng';

interface Props {
  gameType: string;
}

export default function QRButton({ gameType }: Props) {
  const [open, setOpen] = useState(false);
  const { copied, copy } = useCopyToClipboard();
  const wrapperRef = useRef<HTMLDivElement>(null);
  useEscapeKey(() => setOpen(false), open);

  const gameUrl = typeof window !== 'undefined'
    ? `${window.location.origin}/games/${gameType}?utm_source=qr`
    : `https://games-for-my-kids.vercel.app/games/${gameType}?utm_source=qr`;

  const handleDownload = () => {
    const svg = wrapperRef.current?.querySelector('svg');
    if (svg) downloadSvgAsPng(svg, `game-${gameType}-qr.png`);
  };

  return (
    <>
      {/* Lifts above the offline banner / championship bar while they show (OfflineBanner and
          ChampionshipOverlay publish their heights as these variables). */}
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-[calc(1rem_+_var(--gfk-offline-bar-h,0px)_+_var(--gfk-champ-bar-h,0px))] inset-s-4 z-40 flex min-h-11 min-w-11 items-center justify-center bg-white/90 backdrop-blur-sm rounded-full p-2.5 shadow-lg border border-gray-200 hover:bg-indigo-50 hover:border-indigo-300 transition-[background-color,border-color]"
        aria-label="הצג קוד QR"
        title="קוד QR לשיתוף"
      >
        <QrCode className="w-5 h-5 text-indigo-600" />
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
          onClick={(e) => { if (e.target === e.currentTarget) setOpen(false); }}
        >
          <div className="bg-white rounded-3xl p-6 max-w-xs w-full shadow-2xl text-center" dir="rtl" role="dialog" aria-modal="true" aria-label="שתף את המשחק">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-bold text-indigo-900">שתף את המשחק</h2>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="סגור"
                className="-m-2 flex min-h-11 min-w-11 items-center justify-center rounded-full text-gray-600 hover:bg-gray-100 hover:text-gray-800"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div ref={wrapperRef} className="bg-indigo-50 rounded-2xl p-3 inline-block mb-4">
              <QRCode
                value={gameUrl}
                size={220}
                fgColor="#1e1b4b"
                bgColor="#eef2ff"
              />
            </div>

            <p className="text-xs text-gray-600 mb-4 break-all">{gameUrl}</p>

            <div className="flex gap-2">
              <button
                onClick={() => void copy(gameUrl)}
                className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-indigo-100 text-indigo-700 text-sm font-medium hover:bg-indigo-200 transition-colors"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copied ? 'הועתק!' : 'העתק'}
              </button>
              <button
                onClick={handleDownload}
                className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 transition-colors"
              >
                <Download className="w-4 h-4" />
                הורד PNG
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

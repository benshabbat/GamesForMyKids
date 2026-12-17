"use client";

import { useDrawingStore } from '../store/drawingStore';

export default function DrawingHeader() {
  const isMobileDevice = useDrawingStore((s) => s.isMobileDevice);

  return (
    <div className="text-center mb-6">
      <div className="bg-white rounded-3xl shadow-2xl p-6 max-w-2xl mx-auto">
        <div className="text-6xl mb-4">🎨</div>
        <h1 className="text-4xl font-bold text-gray-800 mb-2">משחק ציורים</h1>
        <p className="text-gray-600 mb-4">ציירו את מה שבא לכם!</p>
        <p className="text-sm text-gray-500">
          {isMobileDevice
            ? '💡 געו במסך וגררו כדי לצייר או למחוק'
            : '💡 לחצו וגררו עם העכבר כדי לצייר או למחוק'}
        </p>
      </div>
    </div>
  );
}

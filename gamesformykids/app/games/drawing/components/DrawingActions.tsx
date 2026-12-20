"use client";

import styles from '../drawing.module.css';
import { useDrawingStore } from '../store/drawingStore';

export default function DrawingActions() {
  const { clearCanvas, saveDrawing } = useDrawingStore();

  // Clearing cannot be undone, so ask first — a stray tap must not wipe the child's drawing.
  const handleClear = () => {
    if (window.confirm('למחוק את כל הציור?')) clearCanvas();
  };

  return (
    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-8">
      <button
        onClick={handleClear}
        className="bg-gradient-to-r from-red-600 to-red-700 text-white px-8 py-4 rounded-2xl hover:from-red-700 hover:to-red-800 transform hover:scale-105 transition duration-200 font-bold shadow-lg shadow-red-200"
      >
        🗑️ נקה הכל
      </button>

      <button
        onClick={saveDrawing}
        className={`bg-gradient-to-r from-green-700 to-green-800 text-white px-8 py-4 rounded-2xl hover:from-green-800 hover:to-green-900 transform hover:scale-105 transition duration-200 font-bold shadow-lg shadow-green-200 ${styles.saveButton}`}
      >
        💾 שמור ציור
      </button>
    </div>
  );
}

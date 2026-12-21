"use client";

import styles from '../drawing.module.css';
import { useDrawingStore } from '../store/drawingStore';

export default function DrawingTools() {
  const { brushSize, eraserSize, isErasing, setBrushSize, setEraserSize, toggleEraser, selectDrawMode } = useDrawingStore();
  const isMobileDevice = useDrawingStore((s) => s.isMobileDevice);
  return (
    <div className="bg-white rounded-2xl shadow-lg p-2 md:p-6">
      <div className="text-lg font-bold text-gray-700 mb-4 text-center hidden md:block">🛠️ כלים</div>
      
      {/* מצב ציור/מחיקה */}
      <div className="space-y-3 mb-2 md:mb-6">
        <div className="text-sm font-medium text-gray-600 text-center hidden md:block">מצב:</div>
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={selectDrawMode}
            className={`px-4 py-2 md:py-3 rounded-xl text-sm font-medium transition duration-200 shadow-md ${styles.toolButton} ${
              !isErasing 
                ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-blue-200' 
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            🖌️ ציור
          </button>
          <button
            onClick={toggleEraser}
            className={`px-4 py-2 md:py-3 rounded-xl text-sm font-medium transition duration-200 shadow-md ${styles.toolButton} ${
              isErasing 
                ? 'bg-gradient-to-r from-orange-700 to-orange-800 text-white shadow-orange-200' 
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            🧹 מחיקה
          </button>
        </div>
      </div>
      
      {/* גודל מברשת */}
      {!isErasing && (
        <div className="mb-1 md:mb-6">
          <label htmlFor="drawing-brush-size" className="block text-sm font-medium text-gray-600 mb-1 md:mb-3 text-center">
            גודל מברשת: <span className="font-bold text-blue-600">{brushSize}px</span>
          </label>
          <div className="px-2">
            <input
              id="drawing-brush-size"
              type="range"
              min="1"
              max={isMobileDevice ? "15" : "20"}
              value={brushSize}
              onChange={(e) => setBrushSize(Number(e.target.value))}
              className={`w-full h-2 bg-blue-100 rounded-lg appearance-none cursor-pointer ${styles.sliderThumb}`}
            />
          </div>
        </div>
      )}
      
      {/* גודל מחק */}
      {isErasing && (
        <div className="mb-1 md:mb-6">
          <label htmlFor="drawing-eraser-size" className="block text-sm font-medium text-gray-600 mb-1 md:mb-3 text-center">
            גודל מחק: <span className="font-bold text-orange-600">{eraserSize}px</span>
          </label>
          <div className="px-2">
            <input
              id="drawing-eraser-size"
              type="range"
              min="5"
              max={isMobileDevice ? "30" : "40"}
              value={eraserSize}
              onChange={(e) => setEraserSize(Number(e.target.value))}
              className={`w-full h-2 bg-orange-100 rounded-lg appearance-none cursor-pointer ${styles.sliderThumb}`}
            />
          </div>
        </div>
      )}
    </div>
  );
}

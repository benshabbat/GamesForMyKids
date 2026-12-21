'use client';

export function ColoringHeader() {
  return (
    <div className="text-center mb-2 md:mb-4">
      <h1 className="text-2xl md:text-4xl font-bold text-purple-800 mb-1">
        🎨 צביעת תמונות
      </h1>
      <p className="text-purple-600 text-sm hidden md:block">
        בחרו צבע ולחצו על חלק בציור כדי לצבוע אותו
      </p>
    </div>
  );
}

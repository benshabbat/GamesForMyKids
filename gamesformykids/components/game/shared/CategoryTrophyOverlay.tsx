interface Props {
  categoryTitle: string;
  onDismiss: () => void;
}

export default function CategoryTrophyOverlay({ categoryTitle, onDismiss }: Props) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 cursor-pointer"
      onClick={onDismiss}
    >
      <div className="bg-linear-to-br from-yellow-300 to-amber-500 rounded-3xl p-10 text-center shadow-2xl max-w-sm mx-4 motion-safe:animate-bounce">
        <div className="text-7xl mb-4">🏆</div>
        <h2 className="text-3xl font-black text-white mb-2">כל הכבוד!</h2>
        <p className="text-xl text-white/90 font-bold">השלמת את כל משחקי הקטגוריה</p>
        <p className="text-lg text-white mt-1 font-semibold">{categoryTitle}</p>
        <p className="text-sm text-white/75 mt-4">🥇 🌟 🎉</p>
      </div>
    </div>
  );
}

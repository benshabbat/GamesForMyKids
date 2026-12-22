'use client';

import GameResultCard from '@/components/game/shared/GameResultCard';

interface CompleteViewProps {
  score: number;
  maxScore: number;
  onRestart: () => void;
}

export default function CompleteView({ score, maxScore, onRestart }: CompleteViewProps) {
  const percent = Math.round((score / maxScore) * 100);

  const getMessage = () => {
    if (percent >= 90) return { emoji: '👑', title: 'מדהים! אתה אלוף!', sub: 'ידיעת הצדיקים שלך מצוינת!' };
    if (percent >= 70) return { emoji: '🌟', title: 'כל הכבוד!', sub: 'למדת הרבה על הצדיקים!' };
    if (percent >= 50) return { emoji: '😊', title: 'עבודה טובה!', sub: 'כדאי לקרוא שוב את הסיפורים.' };
    return { emoji: '📖', title: 'המשך ללמוד!', sub: 'נסה שוב וקרא היטב את הסיפורים.' };
  };

  const { emoji, title, sub } = getMessage();
  const stars = Math.ceil((score / maxScore) * 5);

  return (
    <GameResultCard
      emoji={emoji}
      animateEmoji
      title={title}
      subtitle={sub}
      gradientClass="from-amber-100 via-yellow-50 to-orange-100"
      classes={{
        title: 'text-2xl font-bold text-gray-800 dark:text-gray-100 mb-2',
        subtitle: 'text-gray-500 dark:text-gray-300 mb-4',
      }}
      buttonClass="from-amber-600 to-orange-600"
      onRestart={onRestart}
      restartLabel="🔄 שחק שוב"
      celebrate={percent >= 60}
      perfect={percent === 100}
    >
      {/* כוכבים */}
      <div className="flex justify-center gap-1 mb-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <span key={i} className={`text-3xl transition ${i < stars ? 'opacity-100 scale-110' : 'opacity-20'}`}>
            ⭐
          </span>
        ))}
      </div>

      {/* ניקוד */}
      <div className="bg-amber-50 rounded-2xl p-4 mb-4">
        <p className="text-4xl font-bold text-amber-700 mb-1">{score} / {maxScore}</p>
        <p className="text-amber-600">נקודות</p>
        <div className="mt-3 h-3 bg-amber-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-amber-400 rounded-full transition-[width] duration-1000"
            style={{ width: `${percent}%` }}
          />
        </div>
        <p className="text-amber-500 text-sm mt-1">{percent}% תשובות נכונות</p>
      </div>

      {/* סיפורים שלמדנו */}
      <div className="text-start bg-gray-50 rounded-2xl p-4">
        <p className="font-bold text-gray-700 mb-2">📜 הצדיקים שלמדת:</p>
        <div className="space-y-1 text-sm text-gray-600">
          <p>✨ הבעל שם טוב – שמחה ואהבה בעבודת ה׳</p>
          <p>📖 רבי עקיבא – לעולם לא מאוחר ללמוד</p>
          <p>🕊️ החפץ חיים – לשמור על הלשון</p>
          <p>🔥 רשב&quot;י – כוח לימוד התורה</p>
          <p>🕯️ רבי מאיר בעל הנס – אמונה חזקה</p>
          <p>🌿 רבי מנחם מנדל – אהבת ארץ ישראל</p>
        </div>
      </div>
    </GameResultCard>
  );
}

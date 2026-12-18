import type { ReactNode } from 'react';

/** Page colours + heading of a menu screen. */
export interface MenuHeaderProps {
  gradient: string;
  titleColor: string;
  subtitleColor: string;
  emoji: string;
  title: string;
  description: string;
}

/** Page frame + heading (emoji, title, description) shared by the mode/topic menu screens. */
export default function MenuScreenLayout({ gradient, titleColor, subtitleColor, emoji, title, description, children }: MenuHeaderProps & { children: ReactNode }) {
  return (
    <div className={`min-h-screen bg-gradient-to-br ${gradient} p-4`} dir="rtl">
      <div className="max-w-xl mx-auto">
        <div className="text-center mb-8">
          <div className="text-6xl mb-3">{emoji}</div>
          <h1 className={`text-3xl font-bold ${titleColor} mb-2`}>{title}</h1>
          <p className={subtitleColor}>{description}</p>
        </div>
        {children}
      </div>
    </div>
  );
}

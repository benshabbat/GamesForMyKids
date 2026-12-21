import type { ModeCardProps } from '../types/ui';

export default function ModeCard({ onClick, icon, iconBgClass, title, description, emojis, badgeText, badgeClass }: ModeCardProps) {
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onClick(); }
      }}
      className="bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transform hover:scale-105 transition duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-purple-400"
    >
      <div className="text-center">
        <div className={`w-20 h-20 ${iconBgClass} rounded-full flex items-center justify-center mx-auto mb-4`}>
          {icon}
        </div>
        <h2 className="text-2xl font-bold text-gray-800 mb-3">{title}</h2>
        <p className="text-gray-600 mb-4">{description}</p>
        <div className="flex justify-center gap-2 text-2xl mb-4">
          {emojis.map((e, i) => <span key={i}>{e}</span>)}
        </div>
        <div className={`${badgeClass} px-4 py-2 rounded-full text-sm font-bold`}>{badgeText}</div>
      </div>
    </div>
  );
}

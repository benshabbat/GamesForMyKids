import { SectionContainer } from './SectionContainer';
import { AccessibilityToggleRow, type AccessibilityToggleRowProps } from './AccessibilityToggleRow';

const ROWS: readonly AccessibilityToggleRowProps[] = [
  {
    flag: 'colorblind',
    title: 'מצב עיוורי צבעים 🎨',
    description: 'מחליף ירוק/אדום לכחול/כתום (מותאם לדאוטרנופיה ופרוטנופיה)',
    ariaLabel: 'הפעל מצב עיוורי צבעים',
  },
  {
    flag: 'reducedMotion',
    title: 'הפחת תנועה 🧘',
    description: 'מבטל אנימציות ומעברים (מומלץ לרגישות חושית ו-ADHD)',
    ariaLabel: 'הפחת תנועה',
  },
  {
    flag: 'highContrast',
    title: 'ניגודיות גבוהה ⬛⬜',
    description: 'מגביר ניגודיות רקע/טקסט ומדגיש מסגרות סביב כפתורים וכרטיסים',
    ariaLabel: 'הפעל ניגודיות גבוהה',
  },
];

export function ColorblindSection() {
  return (
    <SectionContainer title="נגישות" emoji="♿">
      <div className="space-y-3">
        {ROWS.map((row) => <AccessibilityToggleRow key={row.flag} {...row} />)}
      </div>
    </SectionContainer>
  );
}

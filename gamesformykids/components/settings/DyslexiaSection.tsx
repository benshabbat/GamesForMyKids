import { SectionContainer } from './SectionContainer';
import { AccessibilityToggleRow } from './AccessibilityToggleRow';

export function DyslexiaSection() {
  return (
    <SectionContainer title="קריאה נגישה" emoji="📖">
      <AccessibilityToggleRow
        flag="dyslexiaMode"
        title="מצב קריאה לדיסלקציה 📖"
        description="מגדיל מרווח בין אותיות ושורות ומקל על קריאת טקסט במשחקים"
        ariaLabel="הפעל מצב קריאה לדיסלקציה"
      />
    </SectionContainer>
  );
}

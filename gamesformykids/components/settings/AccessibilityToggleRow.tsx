'use client';
import { useAccessibilityFlag } from '@/hooks/shared/app/useAccessibilityFlag';
import type { AccessibilityFlag } from '@/lib/utils/accessibilityFlags';
import { SwitchToggle } from './SwitchToggle';

export interface AccessibilityToggleRowProps {
  flag: AccessibilityFlag;
  title: string;
  description: string;
  ariaLabel: string;
}

export function AccessibilityToggleRow({ flag, title, description, ariaLabel }: AccessibilityToggleRowProps) {
  const [enabled, toggle] = useAccessibilityFlag(flag);

  return (
    <div className="flex items-center justify-between p-3 bg-white rounded-xl border border-gray-200">
      <div>
        <p className="font-medium text-gray-800">{title}</p>
        <p className="text-sm text-gray-500">{description}</p>
      </div>
      <SwitchToggle enabled={enabled} onToggle={toggle} label={ariaLabel} />
    </div>
  );
}

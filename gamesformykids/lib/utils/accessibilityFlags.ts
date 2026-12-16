/**
 * Accessibility modes the player can switch on in Settings. Each one is a
 * localStorage flag mirrored onto a `data-*` attribute of <html>, which
 * globals.css styles (`[data-colorblind="true"]`, `[data-dyslexia-mode="true"]`…).
 *
 * At runtime the <html> attribute is the source of truth; storage only carries
 * the choice to the next visit. ACCESSIBILITY_BOOT_SCRIPT (inlined in
 * app/layout.tsx) copies storage onto <html> before hydration, so every mode
 * survives a reload without a flash.
 */
interface AccessibilityFlagConfig {
  storageKey: string;
  /** camelCase key on `document.documentElement.dataset`. */
  datasetKey: string;
  /** Also on by default when this media query matches (OS-level preference). */
  osMediaQuery?: string;
}

export const ACCESSIBILITY_FLAGS = {
  colorblind: { storageKey: 'gfk_colorblind', datasetKey: 'colorblind' },
  reducedMotion: {
    storageKey: 'gfk_reduced_motion',
    datasetKey: 'reducedMotion',
    osMediaQuery: '(prefers-reduced-motion: reduce)',
  },
  highContrast: { storageKey: 'gfk_high_contrast', datasetKey: 'highContrast' },
  dyslexiaMode: { storageKey: 'gfk_dyslexia_mode', datasetKey: 'dyslexiaMode' },
} as const satisfies Record<string, AccessibilityFlagConfig>;

export type AccessibilityFlag = keyof typeof ACCESSIBILITY_FLAGS;

function configOf(flag: AccessibilityFlag): AccessibilityFlagConfig {
  return ACCESSIBILITY_FLAGS[flag];
}

/** Whether the mode is active on this page right now. */
export function isAccessibilityFlagOn(flag: AccessibilityFlag): boolean {
  return document.documentElement.dataset[configOf(flag).datasetKey] === 'true';
}

/** Applies the mode to the page and remembers the choice for the next visit. */
export function setAccessibilityFlag(flag: AccessibilityFlag, enabled: boolean): void {
  const { storageKey, datasetKey } = configOf(flag);
  document.documentElement.dataset[datasetKey] = enabled ? 'true' : '';
  try {
    if (enabled) localStorage.setItem(storageKey, 'true');
    else localStorage.removeItem(storageKey);
  } catch {
    // Storage blocked: the mode still applies for this page, it just won't persist.
  }
}

function bootStatement({ storageKey, datasetKey, osMediaQuery }: AccessibilityFlagConfig): string {
  const osCheck = osMediaQuery ? `||matchMedia('${osMediaQuery}').matches` : '';
  return `try{if(localStorage.getItem('${storageKey}')==='true'${osCheck})document.documentElement.dataset.${datasetKey}='true'}catch{}`;
}

/** Inline <script> body that restores every stored mode before hydration. */
export const ACCESSIBILITY_BOOT_SCRIPT = Object.values(ACCESSIBILITY_FLAGS)
  .map((config) => bootStatement(config))
  .join(';');

interface SwitchToggleProps {
  enabled: boolean;
  onToggle: () => void;
  label: string;
}

export function SwitchToggle({ enabled, onToggle, label }: SwitchToggleProps) {
  return (
    <button
      onClick={onToggle}
      role="switch"
      aria-checked={enabled}
      aria-label={label}
      className={`relative w-12 h-6 rounded-full transition-colors ${enabled ? 'bg-blue-500' : 'bg-gray-300'}`}
    >
      <span
        className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${enabled ? 'translate-x-6' : 'translate-x-0.5'}`}
      />
    </button>
  );
}

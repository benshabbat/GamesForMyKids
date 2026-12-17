export interface GenericBoxProps {
  title?: string;
  icon?: string;
  children: React.ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'error' | 'celebration' | 'challenge' | 'tips';
  size?: 'small' | 'medium' | 'large';
  animation?: string;
  className?: string;
}

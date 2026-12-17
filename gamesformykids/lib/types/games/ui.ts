// Game UI Component Types

export interface GameLoadingProps {
  message?: string;
  progress?: number;
  /** Shown big at the top; defaults to a game controller. */
  emoji?: string;
  /** The game's name. When given, the screen introduces that game while it loads. */
  title?: string;
  description?: string;
}

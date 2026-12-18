/**
 * Item-grid layouts shared by the game UI configs (GameUIConfig.grid.className).
 * `default` is also what GenericStartScreen uses when a config sets none.
 */
export const GRID_CLASS = {
  /** 3 columns, 4 from md: the standard start-screen item grid. */
  default: "grid grid-cols-3 md:grid-cols-4 gap-4 max-w-4xl mx-auto",
  /** Centered wrapping row, for decks with few or wide items. */
  wrap: "flex flex-wrap justify-center gap-4",
  /** 2 columns, 3 from md, wider gaps: for large cards. */
  wide: "grid grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto",
} as const;

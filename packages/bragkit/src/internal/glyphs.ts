/** Small line icons (24 × 24, drawn with a stroke) for pins and medals. Our own drawings. */
export const GLYPHS = {
  star: "M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.9z",
  bolt: "M13 2.5 5 13.5h6l-1 8 8-11h-6z",
  flame: "M12 21.5c3.9 0 6.5-2.6 6.5-6.2 0-3.4-2.2-5.3-3.6-7.8-.4 1.9-1.4 3-2.6 3.6.3-3.2-.9-5.9-3.3-7.6.2 3-1.2 5-2.7 6.8-1.2 1.5-1.8 3-1.8 5 0 3.6 2.6 6.2 7.5 6.2z",
  leaf: "M5 19c0-8.5 5.5-14 15-14 0 9.5-5.5 15-14 15M5 19l7-7",
  heart: "M12 20s-7.5-4.6-7.5-10.1A4.2 4.2 0 0 1 12 7.2a4.2 4.2 0 0 1 7.5 2.7C19.5 15.4 12 20 12 20z",
  book: "M4 5.5C6.8 4.5 9.6 4.6 12 6.5c2.4-1.9 5.2-2 8-1v13c-2.8-1-5.6-.9-8 1-2.4-1.9-5.2-2-8-1zM12 6.5v13",
  check: "M5 12.5l4.5 4.5L19 7.5",
  flag: "M5 21V4M5 4.5c4-2 7 2 14 0v9c-7 2-10-2-14 0",
  moon: "M19.5 14.5A8 8 0 0 1 9.5 4.5a8 8 0 1 0 10 10z",
  trophy: "M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8.5 20h7M10 17h4v3h-4z",
  rocket: "M12 3c3.5 2 5 5.5 5 9.5L14.5 15h-5L7 12.5C7 8.5 8.5 5 12 3zM9.5 15 8 19l3-1.5M14.5 15 16 19l-3-1.5M12 9.5h.01",
  globe: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c2.5 2.6 3.7 5.6 3.7 9s-1.2 6.4-3.7 9c-2.5-2.6-3.7-5.6-3.7-9S9.5 5.6 12 3z",
} as const;

export type Glyph = keyof typeof GLYPHS;

/** The path for a glyph name, or the star when the name is unknown. */
export const glyph = (name: string | undefined): string => GLYPHS[(name ?? "star") as Glyph] ?? GLYPHS.star;

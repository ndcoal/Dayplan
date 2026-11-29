export type TextStats = {
  words: number;
  characters: number;
  charactersNoSpaces: number;
  /** Raw reading minutes at 200 words per minute. */
  readingMinutes: number;
};

export const WORDS_PER_MINUTE = 200;

/**
 * Counts words as whitespace-separated tokens of the trimmed text, plus
 * character totals and a reading-time estimate. Everything runs on-device.
 */
export function analyzeText(text: string): TextStats {
  const trimmed = text.trim();
  const words = trimmed ? trimmed.split(/\s+/).length : 0;

  return {
    words,
    characters: text.length,
    charactersNoSpaces: text.replace(/\s/g, "").length,
    readingMinutes: words / WORDS_PER_MINUTE,
  };
}

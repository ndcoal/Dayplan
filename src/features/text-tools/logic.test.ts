import { describe, expect, it } from "vitest";
import { analyzeText } from "./logic";

describe("analyzeText", () => {
  it("returns zeroed stats for empty or blank text", () => {
    expect(analyzeText("")).toEqual({ words: 0, characters: 0, charactersNoSpaces: 0, readingMinutes: 0 });
    expect(analyzeText("   \n\t ").words).toBe(0);
  });

  it("counts single words and whitespace-separated tokens", () => {
    expect(analyzeText("hello").words).toBe(1);
    expect(analyzeText("  multiple   spaces\nand\tnewlines  ").words).toBe(4);
  });

  it("treats punctuation as part of tokens", () => {
    expect(analyzeText("Hello, world!").words).toBe(2);
  });

  it("supports unicode text", () => {
    expect(analyzeText("h\u00E9llo w\u00F6rld").words).toBe(2);
    expect(analyzeText("\u65E5\u672C\u8A9E \u30C6\u30B9\u30C8").words).toBe(2);
  });

  it("counts characters with and without whitespace", () => {
    const stats = analyzeText("a b\nc");
    expect(stats.characters).toBe(5);
    expect(stats.charactersNoSpaces).toBe(3);
  });

  it("estimates reading time at 200 words per minute", () => {
    const words = Array.from({ length: 400 }, (_, i) => `w${i}`).join(" ");
    expect(analyzeText(words).readingMinutes).toBe(2);
    expect(analyzeText("one").readingMinutes).toBe(1 / 200);
  });
});

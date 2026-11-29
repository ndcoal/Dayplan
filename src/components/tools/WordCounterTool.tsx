"use client";

import { useMemo, useState } from "react";
import { Copy, Trash2 } from "lucide-react";
import { analyzeText } from "@/features/text-tools/logic";
import { formatReadingTime } from "@/lib/format";

export function WordCounterTool() {
  const [text, setText] = useState("");
  const [copied, setCopied] = useState(false);
  const stats = useMemo(() => analyzeText(text), [text]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="space-y-5">
      <label className="text-sm font-semibold">
        Paste or type your text
        <textarea
          className="field mt-2 min-h-48"
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="Start typing…"
        />
      </label>

      <div aria-live="polite" className="grid grid-cols-3 gap-3">
        {(
          [
            ["Words", stats.words.toLocaleString("en-US")],
            ["Characters", stats.characters.toLocaleString("en-US")],
            ["Reading time", formatReadingTime(stats.words)],
          ] as const
        ).map(([label, value]) => (
          <div key={label} className="rounded-xl p-4" style={{ background: "var(--bg)" }}>
            <p className="muted text-xs">{label}</p>
            <p className="mt-1 text-xl font-bold tabular-nums">{value}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-2">
        <button type="button" className="btn" onClick={copy} disabled={text.length === 0}>
          <Copy size={16} aria-hidden="true" /> {copied ? "Copied" : "Copy text"}
        </button>
        <button type="button" className="btn" onClick={() => setText("")} disabled={text.length === 0}>
          <Trash2 size={16} aria-hidden="true" /> Clear
        </button>
      </div>

      <p className="text-xs muted">
        Words are counted as whitespace-separated tokens. Reading time is an estimate at about 200 words per
        minute. Nothing you type here leaves your device.
      </p>
    </div>
  );
}

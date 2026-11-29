import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getTool, type ToolInfo } from "@/lib/tools";
import { RecentTracker } from "@/components/tools/RecentTracker";
import { ToolRenderer } from "@/components/tools/ToolRenderer";

/**
 * Static explanation shown beneath each tool (SEO + user guidance):
 * the formula or method, a worked example and a limitation note.
 */
const howItWorks: Record<string, { points: string[] }> = {
  calculator: {
    points: [
      "Enter two numbers and choose an operation: add (+), subtract (−), multiply (×) or divide (÷).",
      "Example: 12.5 × 4 = 50. Decimals and negative numbers are supported.",
      "Dividing by zero is rejected with a clear message, and results too large to display are flagged rather than shown incorrectly.",
    ],
  },
  percentage: {
    points: [
      "The tool computes value × percentage ÷ 100 — for example 15% of 250 is 250 × 15 ÷ 100 = 37.5.",
      "It answers “what is P% of V?”. Percentage increase/decrease and “A is what percent of B?” will arrive as separately labelled modes.",
      "Zero, fractional and negative percentages are all handled.",
    ],
  },
  age: {
    points: [
      "Your age is calculated in completed calendar years, months and days from your date of birth.",
      "The count increments on your birthday itself; a 29 February birthday rolls to 1 March in non-leap years.",
      "Future dates are rejected. The result is a calendar calculation, not a legal or medical statement.",
    ],
  },
  "date-difference": {
    points: [
      "The tool shows the absolute number of calendar days between a start date and an end date.",
      "The start day itself is not counted: from 31 December 2025 to 1 January 2026 is 1 day.",
      "Leap years, month boundaries and reversed date order are handled automatically.",
    ],
  },
  "unit-converter": {
    points: [
      "Length uses the exact definition 1 mile = 1.609344 kilometres; mass uses 1 pound = 0.45359237 kilograms.",
      "Temperature uses °F = °C × 9⁄5 + 32 and °C = (°F − 32) × 5⁄9, so −40 °C converts to −40 °F.",
      "The selected units are always shown next to the result. Volume, area and speed units are planned for a later release.",
    ],
  },
  "word-counter": {
    points: [
      "Words are counted as whitespace-separated tokens after trimming; characters include spaces.",
      "Reading time is an estimate at about 200 words per minute and should be treated as guidance only.",
      "All counting happens in your browser — the text is never sent anywhere.",
    ],
  },
  "focus-timer": {
    points: [
      "The session counts down from 25 minutes using wall-clock timestamps, so switching tabs or throttled timers cannot make it drift.",
      "Pause keeps the remaining time; reset restores the full 25 minutes.",
      "Configurable focus/break durations and session history are planned for a later release.",
    ],
  },
  tasks: {
    points: [
      "Tasks are saved in this browser's local database (IndexedDB) — no account is needed.",
      "Mark tasks complete, delete them with undo, and find the same list on the Planner page.",
      "Local storage is not a backup: clearing site data removes your tasks. Export a copy from Settings.",
    ],
  },
};

export function ToolPageContent({ slug }: { slug: string }) {
  const tool: ToolInfo | undefined = getTool(slug);
  if (!tool) return null;

  const explanation = howItWorks[slug];

  return (
    <div className="mx-auto max-w-3xl">
      <Link href="/tools" className="muted nav-link mb-8 inline-flex items-center gap-2 text-sm">
        <ArrowLeft size={16} aria-hidden="true" /> All tools
      </Link>

      <div className="mb-7">
        <p className="text-sm font-semibold" style={{ color: "var(--accent)" }}>
          {tool.category}
        </p>
        <h1 className="mt-2 text-3xl font-bold sm:text-4xl">{tool.title}</h1>
        <p className="muted mt-2">{tool.description}</p>
      </div>

      <section className="panel space-y-5 p-5 sm:p-7" aria-label={`${tool.title} tool`}>
        <RecentTracker slug={slug} />
        <ToolRenderer slug={slug} />
      </section>

      {explanation ? (
        <section className="mt-8" aria-labelledby="how-it-works">
          <h2 id="how-it-works" className="text-xl font-bold">
            How it works
          </h2>
          <ul className="muted mt-3 space-y-2 text-sm leading-6">
            {explanation.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </section>
      ) : null}

      <p className="muted mt-6 text-xs">
        This tool runs entirely in your browser. DayWise does not require an account and does not send your
        input to a server.
      </p>
    </div>
  );
}

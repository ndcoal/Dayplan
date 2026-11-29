import Link from "next/link";
import { ArrowRight, CheckCircle2, Command, Sparkles } from "lucide-react";
import { ToolBrowser } from "@/components/dashboard/ToolBrowser";

const suggestions = [
  { label: "Make a quick calculation", href: "/tools/calculator" },
  { label: "Organise today's priorities", href: "/planner" },
  { label: "Take a focused break", href: "/tools/focus-timer" },
];

export default function HomePage() {
  return (
    <>
      <section className="mb-12 grid items-center gap-8 lg:grid-cols-[1.25fr_.75fr]">
        <div>
          <div
            className="mb-5 inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold"
            style={{
              background: "color-mix(in srgb, var(--accent) 13%, transparent)",
              color: "var(--brand)",
            }}
          >
            <Sparkles size={15} aria-hidden="true" /> A little more organised, every day
          </div>
          <h1 className="max-w-2xl text-4xl font-bold leading-[1.08] tracking-tight sm:text-6xl">
            Your everyday tools.
            <br />
            <span style={{ color: "var(--accent)" }}>All in one place.</span>
          </h1>
          <p className="muted mt-5 max-w-xl text-lg leading-8">
            Calculate, convert, plan and stay focused with simple tools that are ready whenever you need
            them. No account required.
          </p>
          <Link href="/tools" className="btn btn-primary mt-7">
            Explore DayWise <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>

        <div className="panel relative overflow-hidden p-6 sm:p-8">
          <div className="mb-7 flex items-center justify-between">
            <div>
              <p className="muted text-sm">Your daily space</p>
              <h2 className="mt-1 text-2xl font-bold">A fresh start.</h2>
            </div>
            <span
              aria-hidden="true"
              className="grid h-12 w-12 place-items-center rounded-2xl"
              style={{
                background: "color-mix(in srgb, var(--accent) 15%, transparent)",
                color: "var(--accent)",
              }}
            >
              <Command />
            </span>
          </div>
          <div className="space-y-3">
            {suggestions.map((suggestion) => (
              <Link
                key={suggestion.href}
                href={suggestion.href}
                className="flex items-center gap-3 rounded-xl p-3 text-sm font-medium"
                style={{ background: "var(--bg)" }}
              >
                <CheckCircle2 size={19} style={{ color: "var(--accent)" }} aria-hidden="true" />
                {suggestion.label}
              </Link>
            ))}
          </div>
          <p className="muted mt-6 text-xs">Small steps. Better days.</p>
        </div>
      </section>

      <ToolBrowser />
    </>
  );
}

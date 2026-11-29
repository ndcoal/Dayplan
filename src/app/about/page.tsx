import type { Metadata } from "next";
import Link from "next/link";
import { tools } from "@/lib/tools";

export const metadata: Metadata = {
  title: "About",
  description:
    "DayWise is a collection of simple, reliable everyday tools — calculators, converters, text tools, tasks, notes and a focus timer — that work without an account.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold sm:text-4xl">About DayWise</h1>
        <p className="muted mt-3 leading-7">
          DayWise is a single destination for small, recurring everyday needs: calculating a value, converting
          units, checking a date, counting words, organising tasks, writing a note or completing a focused
          work session. The product aims to feel quick and dependable rather than crowded with features.
        </p>
      </div>

      <section className="mb-8">
        <h2 className="text-xl font-bold">What DayWise believes</h2>
        <ul className="muted mt-3 space-y-2 text-sm leading-6">
          <li>Useful immediately — you can open the site and use a tool without signing up.</li>
          <li>Fast and lightweight — core tools load quickly on modest phones and slower connections.</li>
          <li>Local-first — calculations and your personal notes and tasks stay on your device.</li>
          <li>Clear and trustworthy — units, formulas, assumptions and limitations are shown, not hidden.</li>
          <li>Accessible — readable text, keyboard support, visible focus and sufficient colour contrast.</li>
          <li>
            Respectful monetisation — advertising, if it ever arrives, must not obstruct tools or manipulate
            clicks.
          </li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-bold">What is included today</h2>
        <p className="muted mt-3 leading-7">
          This release includes {tools.length} tools: a calculator, a percentage calculator, an age calculator,
          a date difference counter, a unit converter, a word counter, a focus timer and a local task list —
          plus notes, a daily planner, pinned favourites and a recently used list. Everything works in your
          browser without an account.
        </p>
        <p className="muted mt-3 leading-7">
          Planned next: installable offline PWA packaging, optional cloud sync behind an explicit opt-in, and
          daily learning content. The roadmap is deliberately staged so the core tools stay reliable.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-bold">Important disclaimer</h2>
        <p className="muted mt-3 leading-7">
          DayWise is a general-purpose productivity and utility application. Its calculators and converters
          are everyday tools, not professional financial, medical, legal or engineering advice. Where a
          calculation could be consequential, the formula, units and assumptions are shown — please verify
          important results independently.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-bold">The project</h2>
        <p className="muted mt-3 leading-7">
          DayWise is developed in the open. The source code lives in the{" "}
          <a
            href="https://github.com/ndcoal/Dayplan"
            className="underline decoration-dotted"
            rel="noopener noreferrer"
            target="_blank"
          >
            Dayplan repository on GitHub
          </a>
          . Start with the <Link href="/tools" className="underline decoration-dotted">toolbox</Link> or read
          the <Link href="/privacy" className="underline decoration-dotted">privacy notice</Link>.
        </p>
      </section>
    </div>
  );
}

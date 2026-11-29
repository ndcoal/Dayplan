import type { Metadata } from "next";
import { ToolBrowser } from "@/components/dashboard/ToolBrowser";

export const metadata: Metadata = {
  title: "All tools",
  description:
    "Browse every DayWise tool: calculators, date tools, unit converters, text tools and productivity helpers. Free, no account required.",
  alternates: { canonical: "/tools" },
};

export default function ToolsPage() {
  return (
    <>
      <div className="mb-8">
        <h1 className="text-3xl font-bold sm:text-4xl">All tools</h1>
        <p className="muted mt-2 max-w-2xl">
          Every DayWise tool in one place, grouped by what it does. Search by name or browse the categories —
          everything works without an account.
        </p>
      </div>
      <ToolBrowser />
    </>
  );
}

import type { Metadata } from "next";
import { PlannerClient } from "@/components/planner/PlannerClient";

export const metadata: Metadata = {
  title: "Planner",
  description:
    "Plan your day with a free-form daily plan and a local task list. Everything is saved in your browser — no account required.",
  alternates: { canonical: "/planner" },
};

export default function PlannerPage() {
  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold sm:text-4xl">Planner</h1>
        <p className="muted mt-2 max-w-2xl">
          Write a short plan for the day and keep your tasks next to it. Your plan and tasks stay on this
          device.
        </p>
      </div>
      <PlannerClient />
    </div>
  );
}

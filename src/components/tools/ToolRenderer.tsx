"use client";

import { getTool } from "@/lib/tools";
import { CalculatorTool } from "./CalculatorTool";
import { PercentageTool } from "./PercentageTool";
import { AgeTool } from "./AgeTool";
import { DateDiffTool } from "./DateDiffTool";
import { UnitConverterTool } from "./UnitConverterTool";
import { WordCounterTool } from "./WordCounterTool";
import { FocusTimerTool } from "./FocusTimerTool";
import { TasksTool } from "./TasksTool";

/** Renders the interactive component for a tool slug. */
export function ToolRenderer({ slug }: { slug: string }) {
  const tool = getTool(slug);
  if (!tool) return null;

  switch (slug) {
    case "calculator":
      return <CalculatorTool />;
    case "percentage":
      return <PercentageTool />;
    case "age":
      return <AgeTool />;
    case "date-difference":
      return <DateDiffTool />;
    case "unit-converter":
      return <UnitConverterTool />;
    case "word-counter":
      return <WordCounterTool />;
    case "focus-timer":
      return <FocusTimerTool />;
    case "tasks":
      return <TasksTool />;
    default:
      return null;
  }
}

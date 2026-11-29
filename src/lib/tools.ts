import {
  ArrowLeftRight,
  CalendarDays,
  CalendarRange,
  Calculator,
  CheckSquare,
  Clock3,
  FileText,
  Percent,
  type LucideIcon,
} from "lucide-react";

export type ToolCategory = "Calculate" | "Date & time" | "Convert" | "Text" | "Productivity";

export type ToolInfo = {
  slug: string;
  title: string;
  /** One-line description shown on cards. */
  short: string;
  /** Longer description used on the tool page and in metadata. */
  description: string;
  category: ToolCategory;
  icon: LucideIcon;
  keywords: string[];
};

export const toolCategories: ToolCategory[] = ["Calculate", "Date & time", "Convert", "Text", "Productivity"];

export const tools: ToolInfo[] = [
  {
    slug: "calculator",
    title: "Calculator",
    short: "Quick arithmetic with clear results.",
    description:
      "Add, subtract, multiply and divide two numbers with instant results, input validation and clear error messages.",
    category: "Calculate",
    icon: Calculator,
    keywords: ["math", "arithmetic", "add", "subtract", "multiply", "divide", "sum"],
  },
  {
    slug: "percentage",
    title: "Percentage calculator",
    short: "Find a percentage of any value.",
    description:
      "Calculate a percentage of a value using the formula value × percentage ÷ 100, with the formula and assumptions shown next to the result.",
    category: "Calculate",
    icon: Percent,
    keywords: ["percent", "discount", "of value"],
  },
  {
    slug: "age",
    title: "Age calculator",
    short: "Your age from a birth date.",
    description:
      "Calculate completed years, months and days from a date of birth using calendar-aware birthday logic. Future dates are rejected.",
    category: "Date & time",
    icon: CalendarDays,
    keywords: ["birthday", "how old", "years"],
  },
  {
    slug: "date-difference",
    title: "Date difference",
    short: "Days between two dates.",
    description:
      "Count the absolute number of calendar days between a start date and an end date, including leap years and year boundaries.",
    category: "Date & time",
    icon: CalendarRange,
    keywords: ["days between", "duration", "calendar"],
  },
  {
    slug: "unit-converter",
    title: "Unit converter",
    short: "Convert common units.",
    description:
      "Convert between kilometres and miles, kilograms and pounds, and Celsius and Fahrenheit using documented conversion factors.",
    category: "Convert",
    icon: ArrowLeftRight,
    keywords: ["km", "miles", "kg", "pounds", "celsius", "fahrenheit", "temperature", "length", "mass"],
  },
  {
    slug: "word-counter",
    title: "Word counter",
    short: "Words, characters and reading time.",
    description:
      "Count words and characters as you type and estimate reading time at about 200 words per minute.",
    category: "Text",
    icon: FileText,
    keywords: ["characters", "count", "reading time", "text"],
  },
  {
    slug: "focus-timer",
    title: "Focus timer",
    short: "A 25-minute focus session.",
    description:
      "Run a 25-minute focus session with start, pause and reset that stays accurate even when the tab runs in the background.",
    category: "Productivity",
    icon: Clock3,
    keywords: ["pomodoro", "countdown", "concentration"],
  },
  {
    slug: "tasks",
    title: "Task list",
    short: "A simple local checklist.",
    description:
      "Add tasks, mark them complete and keep them saved in this browser. No account is needed and nothing leaves your device.",
    category: "Productivity",
    icon: CheckSquare,
    keywords: ["todo", "checklist", "list"],
  },
];

export function getTool(slug: string): ToolInfo | undefined {
  return tools.find((tool) => tool.slug === slug);
}

/** Searches tools by title, short description, category or keywords. */
export function searchTools(query: string): ToolInfo[] {
  const q = query.trim().toLowerCase();
  if (!q) return tools;
  return tools.filter((tool) =>
    [tool.title, tool.short, tool.category, ...tool.keywords].join(" ").toLowerCase().includes(q),
  );
}

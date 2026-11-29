import type { Metadata } from "next";
import { NotesManager } from "@/components/notes/NotesManager";

export const metadata: Metadata = {
  title: "Notes",
  description:
    "Create, edit, search and delete personal notes with automatic saving. Notes stay in your browser — private by default.",
  alternates: { canonical: "/notes" },
};

export default function NotesPage() {
  return (
    <div className="mx-auto max-w-4xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold sm:text-4xl">Notes</h1>
        <p className="muted mt-2 max-w-2xl">
          Capture thoughts, lists and reminders. Notes save automatically as you type and remain on this
          device unless you clear them.
        </p>
      </div>
      <NotesManager />
    </div>
  );
}

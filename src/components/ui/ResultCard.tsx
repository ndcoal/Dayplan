"use client";

export function ResultCard({
  label,
  value,
  note,
  error = false,
}: {
  label: string;
  value: string;
  note?: string;
  error?: boolean;
}) {
  return (
    <div className="rounded-2xl p-5" style={{ background: "var(--bg)" }} aria-live="polite" aria-atomic="true">
      <p className="muted text-sm">{label}</p>
      <p className="mt-1 text-3xl font-bold" style={error ? { color: "var(--error)" } : undefined}>
        {value}
      </p>
      {note ? <p className="muted mt-2 text-xs">{note}</p> : null}
    </div>
  );
}

export function StorageNotice({ what }: { what: string }) {
  return (
    <p className="banner" role="status">
      Saving is unavailable in this browser (for example in private browsing), so {what} will not persist.
      Everything else keeps working.
    </p>
  );
}

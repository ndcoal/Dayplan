import Link from "next/link";

export function SiteFooter() {
  return (
    <footer
      className="mt-16 flex flex-col justify-between gap-3 border-t pt-6 text-sm sm:flex-row"
      style={{ borderColor: "var(--line)" }}
    >
      <span className="muted">© {new Date().getFullYear()} DayWise. Made for everyday life.</span>
      <nav className="flex flex-wrap items-center gap-4" aria-label="Footer">
        <Link href="/privacy" className="nav-link">Privacy</Link>
        <Link href="/about" className="nav-link">About</Link>
        <Link href="/settings" className="nav-link">Settings</Link>
        <span className="muted">Simple by design · Private by default</span>
      </nav>
    </footer>
  );
}

import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl py-16 text-center">
      <p className="text-sm font-semibold" style={{ color: "var(--accent)" }}>
        404
      </p>
      <h1 className="mt-2 text-3xl font-bold sm:text-4xl">This page does not exist</h1>
      <p className="muted mt-3">The link may be outdated, or the address mistyped.</p>
      <div className="mt-7 flex justify-center gap-3">
        <Link href="/" className="btn btn-primary">
          Go home
        </Link>
        <Link href="/tools" className="btn">
          Browse tools
        </Link>
      </div>
    </div>
  );
}

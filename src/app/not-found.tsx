import Link from "next/link";

export default function NotFound() {
  return (
    <main className="section-shell flex min-h-svh flex-col items-center justify-center text-center">
      <p className="font-mono text-[12px] uppercase tracking-[0.18em] text-brand">404</p>
      <h1 className="mt-4 text-[clamp(2rem,8vw,3.5rem)] font-semibold tracking-tight text-ink">
        This route doesn&apos;t exist.
      </h1>
      <p className="mt-3 max-w-md text-[15px] text-muted">
        The page you were looking for has moved or never shipped. Head back to the portfolio.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-full bg-brand px-6 py-3 text-[15px] font-semibold text-brand-ink transition-transform hover:-translate-y-0.5"
      >
        Back home
      </Link>
    </main>
  );
}

import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-blush px-4 text-center">
      <span className="text-5xl">🌸</span>
      <h1 className="mt-4 text-4xl font-semibold text-ink">Page not found</h1>
      <p className="mt-2 text-ink-soft">
        The page you&apos;re looking for has wandered off into the garden.
      </p>
      <Link
        href="/"
        className="mt-8 inline-block rounded-full bg-rose-600 px-8 py-3 text-sm font-semibold text-white hover:bg-rose-700"
      >
        Back to home
      </Link>
    </div>
  );
}

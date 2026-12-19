import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-12">
      <div className="w-full max-w-md rounded-3xl border border-[#F8DA92]/35 bg-[#1b111a]/95 p-8 text-center shadow-[0_24px_80px_rgba(0,0,0,0.7)]">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#F7A6C4]">404</p>
        <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-white">
          Page not found
        </h1>
        <p className="mt-2 text-sm text-[#C8BBC3]">
          The page you are looking for does not exist or has moved.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex min-h-[42px] items-center justify-center rounded-full border border-[#F8DA92]/50 bg-[#FBE5A2]/15 px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FBE5A2] transition hover:bg-[#FBE5A2]/25 focus:outline-none focus:ring-2 focus:ring-[#FBE5A2]/60"
        >
          Back to Cherry Studios
        </Link>
      </div>
    </main>
  );
}

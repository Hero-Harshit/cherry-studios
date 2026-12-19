'use client';

import React, { useEffect } from 'react';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    void error;
  }, [error]);

  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-12">
      <div className="w-full max-w-md rounded-3xl border border-[#F3A7C4]/40 bg-[#1b111a]/95 p-8 text-center shadow-[0_24px_80px_rgba(0,0,0,0.7)]">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#F7A6C4]">
          Something went wrong
        </p>
        <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-white">
          Unable to render this view
        </h1>
        <p className="mt-2 text-sm text-[#C8BBC3]">
          Please try reloading the section.
        </p>
        <button
          type="button"
          onClick={() => reset()}
          className="mt-6 inline-flex min-h-[42px] items-center justify-center rounded-full border border-[#F7A6C4]/50 bg-[#F7A6C4]/15 px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FFD8E6] transition hover:bg-[#F7A6C4]/25 focus:outline-none focus:ring-2 focus:ring-[#F7A6C4]"
        >
          Try again
        </button>
      </div>
    </main>
  );
}

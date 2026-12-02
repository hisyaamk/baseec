export default function FloatingCta() {
  return (
    <a
      href="/contact"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full border border-indigo-200 bg-white/80 px-5 py-3 text-sm font-semibold text-blue-600 shadow-lg backdrop-blur-lg transition hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(99,102,241,0.25)]"
    >
      Discuss Project
      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-500 text-white">
        <svg className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
        </svg>
      </span>
    </a>
  );
}


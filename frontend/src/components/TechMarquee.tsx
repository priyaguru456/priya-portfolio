const MARQUEE_ITEMS = [
  'Real Estate CRM',
  'Fintech Applications',
  'React.js',
  'Node.js',
  'Express.js',
  'TypeScript',
  'MySQL',
  'MongoDB',
  'Spring Boot',
  'Tailwind CSS',
  'REST APIs',
  'Full-Stack Architecture',
] as const;

export function TechMarquee() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div
      aria-label="Core engineering domains and technologies"
      className="marquee-wrapper relative overflow-hidden border-y border-white/[0.07] bg-[#07070c] py-4 select-none"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-[#050508] to-transparent sm:w-32"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-[#050508] to-transparent sm:w-32"
      />

      <div className="animate-marquee flex w-max items-center gap-8">
        {repeated.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-8 whitespace-nowrap">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-zinc-400 transition-colors hover:text-violet-200">
              {item}
            </span>
            <span className="h-1 w-1 rounded-full bg-violet-400/60" aria-hidden="true" />
          </div>
        ))}
      </div>
    </div>
  );
}

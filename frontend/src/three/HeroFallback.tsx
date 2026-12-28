export function HeroFallback() {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full items-center justify-center overflow-hidden"
    >
      <div className="pointer-events-none absolute h-[420px] w-[420px] rounded-full bg-violet-600/15 blur-[110px]" />
      <div className="pointer-events-none absolute h-[280px] w-[280px] translate-x-16 -translate-y-12 rounded-full bg-indigo-500/12 blur-[90px]" />

      <div className="relative flex h-[320px] w-[320px] items-center justify-center sm:h-[400px] sm:w-[400px]">
        <div className="animate-slow-spin absolute inset-0 rounded-full border border-violet-400/20" />
        <div
          className="animate-slow-spin absolute inset-8 rounded-full border border-dashed border-white/10"
          style={{ animationDirection: 'reverse', animationDuration: '52s' }}
        />
        <div className="animate-slow-float relative flex h-44 w-64 flex-col justify-between rounded-2xl border border-white/12 bg-[#0e0e16]/85 p-5 shadow-2xl shadow-violet-950/30">
          <div className="flex items-center justify-between">
            <div className="flex gap-1.5">
              <span className="h-2 w-2 rounded-full bg-violet-400/70" />
              <span className="h-2 w-2 rounded-full bg-white/20" />
              <span className="h-2 w-2 rounded-full bg-white/15" />
            </div>
            <span className="font-mono text-[10px] text-violet-300/80">priya.ts</span>
          </div>
          <div className="space-y-2">
            <div className="h-1.5 w-3/4 rounded-full bg-violet-400/45" />
            <div className="h-1.5 w-1/2 rounded-full bg-white/15" />
            <div className="h-1.5 w-5/6 rounded-full bg-indigo-400/35" />
            <div className="h-1.5 w-2/3 rounded-full bg-white/10" />
          </div>
          <div className="flex items-center justify-between border-t border-white/8 pt-2.5">
            <span className="font-mono text-[10px] text-zinc-400">CRM · Fintech · Full-Stack</span>
            <span className="h-2 w-2 rounded-full bg-emerald-400/75" />
          </div>
        </div>
      </div>
    </div>
  );
}

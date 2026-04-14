export function GradientBackdrop() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div className="absolute -left-32 top-0 h-[420px] w-[420px] rounded-full bg-indigo-500/20 blur-3xl dark:bg-indigo-500/25" />
      <div className="absolute right-[-120px] top-1/3 h-[380px] w-[380px] rounded-full bg-fuchsia-500/15 blur-3xl dark:bg-fuchsia-500/20" />
      <div className="absolute bottom-[-80px] left-1/3 h-[320px] w-[320px] rounded-full bg-cyan-400/10 blur-3xl dark:bg-cyan-400/15" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-white/40 via-transparent to-transparent dark:from-white/[0.07]" />
    </div>
  )
}

/**
 * Ambient background: two soft gradient glows and a faint grid.
 * Pure CSS — no canvas, no JS timers, so it costs almost nothing on mobile.
 * Animation is disabled automatically by the global reduced-motion rule.
 */
export function Backdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="grid-backdrop absolute inset-0 opacity-70" />
      <div
        className="absolute -top-40 left-1/2 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full blur-[120px] animate-float"
        style={{ background: "radial-gradient(circle at center, var(--glow-a), transparent 70%)" }}
      />
      <div
        className="absolute -right-40 top-1/3 h-[28rem] w-[28rem] rounded-full blur-[130px]"
        style={{ background: "radial-gradient(circle at center, var(--glow-b), transparent 70%)" }}
      />
      <div
        className="absolute -left-56 bottom-0 h-[26rem] w-[26rem] rounded-full blur-[140px]"
        style={{ background: "radial-gradient(circle at center, var(--glow-a), transparent 75%)" }}
      />
    </div>
  );
}

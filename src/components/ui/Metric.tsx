export function Metric({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-obsidian/50 p-5">
      <div className="text-3xl font-semibold tracking-[-0.04em] text-ivory">{value}</div>
      <div className="mt-2 font-mono text-[11px] uppercase tracking-[0.2em] text-steel">{label}</div>
    </div>
  );
}

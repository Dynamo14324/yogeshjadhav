import type { ReactNode } from 'react';

export function Section({
  id,
  eyebrow,
  title,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="relative mx-auto min-h-screen max-w-7xl px-5 py-24 sm:px-8 lg:px-12">
      <div className="pointer-events-none absolute left-5 top-24 h-px w-20 bg-gradient-to-r from-signal/70 to-transparent" />
      <p className="mb-4 font-mono text-xs uppercase tracking-[0.38em] text-signal/80">{eyebrow}</p>
      <h2 className="max-w-5xl text-4xl font-semibold tracking-[-0.055em] text-ivory sm:text-6xl">{title}</h2>
      <div className="mt-10">{children}</div>
    </section>
  );
}

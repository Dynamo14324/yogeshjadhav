import { DynamicScene } from '@/components/three/DynamicScene';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { Metric } from '@/components/ui/Metric';
import { SignalCard } from '@/components/ui/SignalCard';
import { profile, valuePillars } from '@/data/profile';

export function Hero() {
  return (
    <section className="relative grid min-h-screen place-items-center overflow-hidden px-5 pt-28" aria-labelledby="hero-title">
      <DynamicScene />
      <div className="absolute inset-x-0 bottom-0 h-52 bg-gradient-to-t from-obsidian via-obsidian/80 to-transparent" />
      <div className="relative mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.08fr_.92fr] lg:items-center">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.45em] text-signal">Private AI / Data command center</p>
          <h1 id="hero-title" className="mt-6 text-5xl font-semibold tracking-[-0.075em] text-ivory sm:text-7xl lg:text-8xl">
            {profile.name}
          </h1>
          <h2 className="mt-4 text-xl text-steel sm:text-3xl">{profile.role}</h2>
          <p className="mt-8 max-w-3xl text-base leading-8 text-ivory/74 sm:text-lg">{profile.narrative}</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <MagneticButton href="#projects">Explore project systems</MagneticButton>
            <MagneticButton href={`mailto:${profile.email}`} variant="ghost">Start a secure conversation</MagneticButton>
          </div>
        </div>

        <SignalCard className="p-6 lg:p-8">
          <div className="mb-6 flex items-center justify-between gap-4">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-signal/80">Live capability map</span>
            <span className="rounded-full border border-signal/25 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-signal">verified data</span>
          </div>
          <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
            <Metric value="5+" label="years experience" />
            <Metric value="700k+" label="retail records analyzed" />
            <Metric value="AIR 15" label="AICE-JRF/SRF" />
          </div>
          <div className="mt-6 space-y-3">
            {valuePillars.map((pillar) => (
              <div key={pillar.label} className="rounded-2xl border border-white/10 bg-obsidian/45 p-4">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-amber">{pillar.label}</p>
                <p className="mt-2 text-sm leading-6 text-ivory/68">{pillar.copy}</p>
              </div>
            ))}
          </div>
        </SignalCard>
      </div>
    </section>
  );
}

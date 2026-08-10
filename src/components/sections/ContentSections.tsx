import { Reveal } from '@/components/ui/Reveal';
import { Section } from '@/components/ui/Section';
import { SignalCard } from '@/components/ui/SignalCard';
import { achievements, education, experience, profile, projects, skills } from '@/data/profile';

export function ContentSections() {
  return (
    <>
      <Section id="about" eyebrow="01 / Identity" title="A senior AI and data professional turning operational complexity into intelligent systems.">
        <Reveal>
          <div className="grid gap-6 lg:grid-cols-[1.2fr_.8fr]">
            <SignalCard className="p-8">
              <p className="text-xl leading-9 text-ivory/78">{profile.summary}</p>
              <div className="mt-8 grid gap-3 font-mono text-xs uppercase tracking-[0.18em] text-signal sm:grid-cols-3">
                <span>Predictive models</span>
                <span>Agentic AI</span>
                <span>Data engineering</span>
              </div>
            </SignalCard>
            <SignalCard className="p-8">
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-amber">Operating principle</p>
              <p className="mt-4 text-3xl font-semibold tracking-[-0.05em] text-ivory">Data → intelligence → AI → automation → decisions → impact</p>
              <p className="mt-5 text-sm leading-7 text-ivory/64">The interface uses the same mental model: telemetry streams become signals, signals become systems, and systems become decisions.</p>
            </SignalCard>
          </div>
        </Reveal>
      </Section>

      <Section id="experience" eyebrow="02 / Career telemetry" title="Career path visualized as an evolving intelligence stack.">
        <div className="relative space-y-6 before:absolute before:left-4 before:top-0 before:hidden before:h-full before:w-px before:bg-gradient-to-b before:from-signal/70 before:via-white/10 before:to-transparent md:before:block">
          {experience.map((job, index) => (
            <Reveal key={job.company} delay={index * 0.05}>
              <article className="group relative rounded-[2rem] border border-white/10 bg-gradient-to-br from-white/[0.075] to-white/[0.025] p-7 transition duration-500 hover:-translate-y-1 hover:border-signal/35 hover:shadow-glow md:ml-12">
                <span className="absolute -left-[3.25rem] top-8 hidden h-4 w-4 rounded-full border border-signal bg-obsidian shadow-[0_0_24px_rgba(142,230,209,.5)] md:block" />
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h3 className="text-2xl font-semibold text-ivory">{job.role}</h3>
                    <p className="mt-1 text-steel">{job.company} · {job.place}</p>
                  </div>
                  <span className="rounded-full border border-amber/30 px-4 py-2 font-mono text-xs text-amber">{job.period}</span>
                </div>
                <p className="mt-5 text-sm leading-7 text-signal/75">{job.signal}</p>
                <ul className="mt-6 grid gap-3 text-sm leading-6 text-ivory/70 lg:grid-cols-2">
                  {job.highlights.map((highlight) => <li key={highlight}>• {highlight}</li>)}
                </ul>
                <div className="mt-6 flex flex-wrap gap-2">
                  {job.systems.map((system) => <span key={system} className="rounded-full bg-white/10 px-3 py-1 font-mono text-[11px] text-ivory/70">{system}</span>)}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="skills" eyebrow="03 / 3D skill ecosystem" title="A technology constellation across modeling, intelligence, engineering, and decisions.">
        <div className="grid gap-5 md:grid-cols-2">
          {skills.map((cluster, index) => (
            <Reveal key={cluster.cluster} delay={index * 0.04}>
              <SignalCard className="p-7">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.2em] text-amber">{cluster.orbit}</p>
                    <h3 className="mt-2 text-2xl font-semibold tracking-[-0.04em] text-ivory">{cluster.cluster}</h3>
                  </div>
                  <div className="h-16 w-16 rounded-full border border-signal/25 bg-[radial-gradient(circle,rgba(142,230,209,.18),transparent_60%)]" />
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  {cluster.items.map((skill) => (
                    <span key={skill} className="rounded-full border border-white/10 bg-obsidian/60 px-4 py-2 font-mono text-xs text-steel transition hover:border-signal/50 hover:text-signal">
                      {skill}
                    </span>
                  ))}
                </div>
              </SignalCard>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="projects" eyebrow="04 / Project systems" title="A project laboratory for analytical engines, agentic AI, NLP security, and fleet telemetry.">
        <div className="grid gap-6 lg:grid-cols-2">
          {projects.map((project, index) => (
            <Reveal key={project.name} delay={index * 0.07}>
              <article className="group relative min-h-[430px] overflow-hidden rounded-[2rem] border border-white/10 bg-[linear-gradient(135deg,rgba(142,230,209,.095),rgba(255,255,255,.025))] p-8 transition duration-500 hover:-translate-y-1 hover:border-signal/40 hover:shadow-glow">
                <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full border border-signal/20 bg-signal/[0.025] transition duration-700 group-hover:scale-125" />
                <div className="absolute bottom-6 right-6 h-24 w-24 rounded-full border border-amber/20" />
                <p className="font-mono text-xs uppercase tracking-[0.22em] text-amber">System 0{index + 1}</p>
                <h3 className="mt-3 text-3xl font-semibold tracking-[-0.05em] text-ivory">{project.name}</h3>
                <p className="mt-2 text-sm text-signal/80">{project.theme}</p>
                <div className="mt-6 space-y-4 text-sm leading-6 text-ivory/70">
                  <p><b className="text-signal">Problem:</b> {project.problem}</p>
                  <p><b className="text-signal">Architecture:</b> {project.architecture}</p>
                  <p><b className="text-signal">Methodology:</b> {project.methodology}</p>
                  <p><b className="text-signal">Result:</b> {project.result}</p>
                </div>
                <div className="mt-7 flex flex-wrap gap-2">
                  {project.stack.map((item) => <span key={item} className="rounded-full bg-white/10 px-3 py-1 font-mono text-[11px] text-ivory/75">{item}</span>)}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="research" eyebrow="05 / Research & achievements" title="A knowledge system of verified milestones, publications, and certifications.">
        <div className="grid gap-4 md:grid-cols-2">
          {achievements.map((achievement, index) => (
            <Reveal key={achievement} delay={index * 0.035}>
              <SignalCard className="p-5">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-signal/70">Node {String(index + 1).padStart(2, '0')}</p>
                <p className="mt-3 text-ivory/78">{achievement}</p>
              </SignalCard>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="education" eyebrow="06 / Education" title="Academic foundation for data science, big data analytics, and information technology.">
        <div className="grid gap-5 md:grid-cols-2">
          {education.map((item) => (
            <SignalCard key={item.degree} className="p-7">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-amber">{item.period} · {item.place}</p>
              <h3 className="mt-3 text-2xl font-semibold text-ivory">{item.school}</h3>
              <p className="mt-3 text-ivory/75">{item.degree}</p>
              <p className="mt-4 text-sm leading-6 text-steel">{item.focus}</p>
            </SignalCard>
          ))}
        </div>
      </Section>

      <Section id="contact" eyebrow="07 / Contact uplink" title="A direct channel for AI, data science, engineering, and intelligent-system opportunities.">
        <SignalCard className="p-8">
          <div className="grid gap-5 text-ivory/80 md:grid-cols-2">
            <a className="rounded-2xl border border-white/10 p-4 transition hover:border-signal/45 hover:text-signal" href={`mailto:${profile.email}`}>{profile.email}</a>
            <a className="rounded-2xl border border-white/10 p-4 transition hover:border-signal/45 hover:text-signal" href={`tel:${profile.phone.replace(/\s/g, '')}`}>{profile.phone}</a>
            <a className="rounded-2xl border border-white/10 p-4 transition hover:border-signal/45 hover:text-signal" href={profile.github} target="_blank" rel="noopener noreferrer">{profile.githubLabel}</a>
            <a className="rounded-2xl border border-white/10 p-4 transition hover:border-signal/45 hover:text-signal" href={profile.website} target="_blank" rel="noopener noreferrer">{profile.websiteLabel}</a>
            <span className="rounded-2xl border border-white/10 p-4">{profile.location}</span>
            <span className="rounded-2xl border border-white/10 p-4">{profile.linkedinLabel}</span>
          </div>
        </SignalCard>
      </Section>
    </>
  );
}

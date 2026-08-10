import { ContentSections } from '@/components/sections/ContentSections';
import { Hero } from '@/components/sections/Hero';
import { CustomCursor } from '@/components/ui/CustomCursor';

const navItems = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'research', label: 'Research' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export default function Home() {
  return (
    <>
      <CustomCursor />
      <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-obsidian/60 backdrop-blur-xl">
        <nav aria-label="Primary" className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <a href="#top" className="font-mono text-xs uppercase tracking-[0.3em] text-ivory">YJ / AI Command</a>
          <div className="hidden gap-5 md:flex">
            {navItems.map((item) => (
              <a key={item.id} href={`#${item.id}`} className="text-xs uppercase tracking-[0.18em] text-steel transition hover:text-signal">
                {item.label}
              </a>
            ))}
          </div>
          <a className="rounded-full border border-white/15 px-4 py-2 text-xs text-ivory transition hover:border-signal/45 hover:text-signal" href="mailto:yogesh.jadhav@sdbi.in">
            Contact
          </a>
        </nav>
      </header>
      <main id="top">
        <Hero />
        <ContentSections />
      </main>
      <footer className="border-t border-white/10 px-5 py-10 text-center text-sm text-steel">
        © 2026 Yogesh Jadhav · Data systems, AI orchestration, and intelligent analytics.
      </footer>
    </>
  );
}

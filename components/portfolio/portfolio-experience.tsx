'use client'

import { useState } from 'react'
import { ArrowUpRight, ChevronDown, Mail, MoveDown, Radar, Sparkles } from 'lucide-react'
import { NeuralScene } from './neural-scene'
import { achievements, expertise, projects, sectors } from '@/lib/portfolio-data'

const nav = ['About', 'System', 'Projects', 'Contact']

export function PortfolioExperience() {
  const [active, setActive] = useState('intelligence')
  const activeSector = sectors.find((sector) => sector.id === active) ?? sectors[1]

  return <main id="top" className="command-center min-h-screen overflow-hidden">
    <header className="topbar"><a href="#top" className="brand">YJ<span>/</span>AI</a><nav>{nav.map((item) => <a key={item} href={`#${item.toLowerCase()}`}>{item}</a>)}</nav><div className="status"><i /> SYSTEM ONLINE <span>06.24</span></div></header>

    <section className="hero-console" id="about">
      <NeuralScene />
      <div className="hero-copy"><p className="eyebrow"><span>01</span> SENIOR DATA SCIENTIST / AI SOLUTIONS ARCHITECT</p><h1>Making complexity<br /><em>legible.</em></h1><p className="hero-intro">I design intelligent systems where data, engineering, and applied AI converge — turning difficult signals into useful decisions.</p><a href="#system" className="console-button">ENTER THE SYSTEM <ArrowUpRight data-icon="inline-end" /></a></div>
      <div className="hero-readout"><span>COORDINATES</span><strong>18.5204° N / 73.8567° E</strong><small>AVAILABLE FOR SELECTED COLLABORATIONS</small></div>
      <div className="scroll-cue"><MoveDown /> SCROLL TO EXPLORE</div>
    </section>

    <section id="system" className="system-section"><div className="section-heading"><div><p className="eyebrow"><span>02</span> SYSTEM MAP</p><h2>One practice.<br /><em>Many dimensions.</em></h2></div><p className="section-note">SELECT A NODE TO TRACE THE WORK<br />FROM SIGNAL TO SYSTEM</p></div><div className="system-layout"><div className="sector-list">{sectors.map((sector) => <button key={sector.id} onClick={() => setActive(sector.id)} className={active === sector.id ? 'sector-row active' : 'sector-row'}><span>{sector.number}</span><strong>{sector.label}</strong><ArrowUpRight /></button>)}</div><article className="sector-detail"><div className="detail-top"><span>{activeSector.number} / {activeSector.label}</span><Radar /></div><h3>{activeSector.title}</h3><p>{activeSector.text}</p><div className="metrics">{activeSector.metrics.map((metric) => <div key={metric}><span>●</span>{metric}</div>)}</div><div className="tag-row">{activeSector.tags.map((tag) => <span key={tag}>#{tag}</span>)}</div></article></div></section>

    <section className="manifesto"><div className="manifesto-mark"><Sparkles /></div><p>“The best technical work creates room for people to think better.”</p><span>— A working principle</span></section>

    <section id="projects" className="projects-section"><div className="section-heading"><div><p className="eyebrow"><span>03</span> SELECTED OUTPUTS</p><h2>Built to move<br /><em>the needle.</em></h2></div><p className="section-note">CASE FILES / 2026</p></div><div className="project-grid">{projects.map((project, i) => <article key={project.title} className="project-card"><div className="project-index">0{i + 1} / {project.type}<ArrowUpRight /></div><h3>{project.title}</h3><p>{project.description}</p><div className="tag-row">{project.tags.map((tag) => <span key={tag}>#{tag}</span>)}</div></article>)}</div></section>

    <section className="signal-section"><div><p className="eyebrow"><span>04</span> SIGNAL / PRACTICE</p><h2>Always<br /><em>in beta.</em></h2><p className="signal-copy">Exploring the frontier where machine intelligence meets better human judgment — with a bias toward learning in public and shipping thoughtfully.</p></div><div className="signal-list">{achievements.map((item, i) => <div key={item}><span>0{i + 1}</span><strong>{item}</strong><ArrowUpRight /></div>)}</div></section>

    <section id="contact" className="contact-section"><p className="eyebrow"><span>05</span> OPEN CHANNEL</p><h2>Have a hard problem?<br /><em>Let&apos;s make it legible.</em></h2><a href="mailto:hello@yogeshjadhav.dev" className="contact-link"><Mail /> hello@yogeshjadhav.dev <ArrowUpRight /></a></section>
    <footer><span>YOGESH JADHAV / DATA × AI</span><span>DESIGNED FOR CLARITY / BUILT WITH INTENT</span></footer>
  </main>
}

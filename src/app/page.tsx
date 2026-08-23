"use client";

import { useState } from "react";
import Image from "next/image";
import { about, education, experience, projects, skills, socials } from "@/data";

const ArrowUpRight = () => <span aria-hidden="true" className="text-lg leading-none">↗</span>;

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <p className="mb-5 font-mono text-xs font-medium uppercase tracking-[0.22em] text-emerald-600">{children}</p>;
}

function InitialIcon({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-600 shadow-lg shadow-emerald-500/25 ${className}`}>
      <span className="font-mono text-sm font-bold tracking-tight text-white">BY</span>
    </div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="overflow-hidden bg-white text-slate-900">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-100/90 bg-white/85 backdrop-blur-md">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 lg:px-8" aria-label="Main navigation">
          <a href="#top" className="flex items-center gap-2" onClick={() => setMenuOpen(false)}>
            <InitialIcon className="h-8 w-8" />
          </a>
          <button className="rounded-md p-2 text-slate-600 hover:bg-slate-50 md:hidden" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
            <span className="block h-0.5 w-5 bg-current" /><span className="mt-1 block h-0.5 w-5 bg-current" /><span className="mt-1 block h-0.5 w-5 bg-current" />
          </button>
          <div className={`${menuOpen ? "flex" : "hidden"} absolute left-0 right-0 top-full flex-col border-b border-slate-100 bg-white px-6 py-4 md:static md:flex md:flex-row md:items-center md:gap-8 md:border-0 md:bg-transparent md:p-0`}>
            {[["About", "about"], ["Work", "work"], ["Experience", "experience"], ["Contact", "contact"]].map(([label, href]) => (
              <a key={href} href={`#${href}`} className="border-b border-slate-100 py-3 text-sm text-slate-600 transition-colors hover:text-emerald-600 md:border-0 md:py-0" onClick={() => setMenuOpen(false)}>{label}</a>
            ))}
            <a href={socials.github} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-slate-900 hover:text-emerald-600 md:mt-0">GitHub <ArrowUpRight /></a>
          </div>
        </nav>
      </header>

      <section id="top" className="relative mx-auto flex min-h-[min(820px,100vh)] max-w-6xl items-center px-6 pb-24 pt-36 lg:px-8">
        <div className="pointer-events-none absolute -right-40 top-20 h-[520px] w-[520px] rounded-full bg-emerald-50 blur-3xl" />
        <div className="relative grid items-center gap-12 lg:grid-cols-[1fr_320px]">
          <div className="animate-fade-up">
            <p className="mb-7 font-mono text-sm font-medium uppercase tracking-[0.22em] text-emerald-600">Software engineer · Tangerang, Indonesia</p>
            <h1 className="max-w-4xl text-5xl font-semibold leading-[1.02] tracking-[-0.06em] text-slate-950 sm:text-7xl lg:text-[6.5rem]">Building systems<br /><span className="text-emerald-500">that make sense.</span></h1>
            <p className="mt-9 max-w-2xl text-lg leading-8 text-slate-500">I&apos;m <span className="font-medium text-slate-800">{about.name}</span> — a {about.role.toLowerCase()}. I turn complex problems into useful, thoughtful digital products.</p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a href="#work" className="inline-flex items-center gap-3 rounded-full bg-slate-950 px-6 py-3.5 text-sm font-medium text-white transition-all hover:bg-emerald-600 hover:shadow-lg hover:shadow-emerald-500/20">See my work <ArrowUpRight /></a>
              <a href={`mailto:${about.email}`} className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-6 py-3.5 text-sm font-medium text-slate-700 transition-colors hover:border-emerald-300 hover:text-emerald-600">Let&apos;s talk</a>
            </div>
            <div className="mt-16 flex items-center gap-5 text-sm text-slate-400"><span className="h-px w-12 bg-slate-200" /><span>Available for meaningful projects</span></div>
          </div>
          <div className="hidden lg:flex lg:justify-end">
            <div className="relative h-72 w-72 animate-fade-up delay-200">
              <Image src="/me.png" alt={about.name} fill sizes="(min-width: 1024px) 18rem, 0px" className="rounded-2xl object-cover shadow-2xl shadow-slate-300/50" priority />
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="border-y border-slate-100 bg-slate-50/60">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-24 lg:grid-cols-[1fr_1.5fr] lg:px-8 lg:py-32">
          <div><SectionLabel>01 · About</SectionLabel><h2 className="max-w-sm text-3xl font-semibold leading-tight tracking-[-0.04em] text-slate-950 sm:text-4xl">Curiosity is my<br /><span className="text-emerald-500">favorite tool.</span></h2><div className="mt-8"><InitialIcon className="h-12 w-12" /><p className="mt-4 text-sm text-slate-400">BY — {about.name}</p></div></div>
          <div className="max-w-2xl text-base leading-8 text-slate-600"><p>{about.about}</p><p className="mt-6">Over the years, I&apos;ve worked across web development, enterprise applications, and data-driven experiments. I enjoy the space where solid engineering meets a clear understanding of people and their problems.</p><a href={`mailto:${about.email}`} className="mt-8 inline-flex items-center gap-2 border-b border-emerald-500 pb-1 text-sm font-medium text-slate-900 hover:text-emerald-600">{about.email} <ArrowUpRight /></a></div>
        </div>
      </section>

      <section id="work" className="mx-auto max-w-6xl px-6 py-24 lg:px-8 lg:py-32">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div><SectionLabel>02 · Selected work</SectionLabel><h2 className="text-3xl font-semibold tracking-[-0.04em] text-slate-950 sm:text-4xl">Things I&apos;ve built.</h2></div><p className="max-w-xs text-sm leading-6 text-slate-500">A selection of systems, tools, and experiments from my engineering journey.</p></div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{projects.map((project, i) => <ProjectCard key={project.title} project={project} featured={i === 0} />)}</div>
      </section>

      <section id="experience" className="border-y border-slate-100 bg-slate-50/60">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-24 lg:grid-cols-[1fr_2fr] lg:px-8 lg:py-32"><div><SectionLabel>03 · Experience</SectionLabel><h2 className="max-w-sm text-3xl font-semibold leading-tight tracking-[-0.04em] text-slate-950 sm:text-4xl">Where I&apos;ve<br /><span className="text-emerald-500">learned by doing.</span></h2></div><div>{experience.map((item) => <TimelineItem key={item.title} {...item} />)}</div></div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-12 px-6 py-24 lg:grid-cols-2 lg:px-8 lg:py-32"><div><SectionLabel>04 · Education</SectionLabel><h2 className="text-3xl font-semibold tracking-[-0.04em] text-slate-950 sm:text-4xl">Always learning.</h2></div><div>{education.map((item) => <TimelineItem key={item.title} {...item} />)}</div></section>

      <section className="bg-slate-950 text-white"><div className="mx-auto grid max-w-6xl gap-12 px-6 py-24 lg:grid-cols-[1fr_1.5fr] lg:px-8 lg:py-32"><div><SectionLabel>05 · Tech stack</SectionLabel><h2 className="max-w-sm text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-4xl">The tools behind<br /><span className="text-emerald-400">the work.</span></h2></div><div className="flex flex-wrap content-start gap-3">{skills.map((skill) => <div key={skill.name} className="group flex items-center gap-3 rounded-full border border-slate-700 px-4 py-2.5 transition-colors hover:border-emerald-500"><span className="font-mono text-xs font-bold text-emerald-400">{skill.icon}</span><span className="text-sm text-slate-300 group-hover:text-white">{skill.name}</span></div>)}</div></div></section>

      <section id="contact" className="mx-auto max-w-6xl px-6 py-24 lg:px-8 lg:py-32"><SectionLabel>06 · Contact</SectionLabel><h2 className="max-w-4xl text-5xl font-semibold leading-[1.05] tracking-[-0.06em] text-slate-950 sm:text-7xl">Have a problem worth<br /><span className="text-emerald-500">solving together?</span></h2><div className="mt-10 flex flex-wrap items-center gap-5"><a href={`mailto:${about.email}`} className="inline-flex items-center gap-3 rounded-full bg-emerald-500 px-7 py-4 text-sm font-medium text-white transition-all hover:bg-emerald-600 hover:shadow-lg hover:shadow-emerald-500/20">Send me an email <ArrowUpRight /></a><div className="flex items-center gap-5 text-sm text-slate-500"><a href={socials.linkedin} target="_blank" rel="noreferrer" className="hover:text-emerald-600">LinkedIn</a><a href={socials.github} target="_blank" rel="noreferrer" className="hover:text-emerald-600">GitHub</a><a href={socials.medium} target="_blank" rel="noreferrer" className="hover:text-emerald-600">Medium</a></div></div></section>

      <footer className="border-t border-slate-100"><div className="mx-auto flex max-w-6xl flex-col justify-between gap-3 px-6 py-7 text-xs text-slate-400 sm:flex-row lg:px-8"><span>© {new Date().getFullYear()} {about.name}</span><span className="font-mono">Designed & built with intention.</span></div></footer>
    </main>
  );
}

function ProjectCard({ project, featured = false }: { project: typeof projects[number]; featured?: boolean }) {
  return <article className={`${featured ? "sm:col-span-2 lg:col-span-2" : ""} group flex min-h-[280px] flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 transition-all hover:-translate-y-1 hover:border-emerald-200 hover:shadow-xl hover:shadow-slate-200/50`}><div><div className="mb-8 flex items-start justify-between"><span className="font-mono text-xs text-slate-400">PROJECT</span>{project.link ? <a href={project.link} target="_blank" rel="noreferrer" className="text-slate-400 transition-colors hover:text-emerald-500"><ArrowUpRight /></a> : <span className="text-slate-200"><ArrowUpRight /></span>}</div><h3 className={`${featured ? "text-2xl" : "text-xl"} font-semibold tracking-[-0.03em] text-slate-950`}>{project.title}</h3><p className="mt-3 max-w-xl text-sm leading-6 text-slate-500">{project.description}</p></div><div className="mt-8 flex flex-wrap gap-2">{project.tags.map((tag) => <span key={tag} className="rounded-full bg-slate-50 px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-slate-500">{tag}</span>)}</div></article>;
}

function TimelineItem({ title, description, date }: { title: string; description: string; date: string }) {
  return <article className="relative border-l border-slate-200 pb-12 pl-7 last:pb-0"><span className="absolute -left-[5px] top-1 h-2 w-2 rounded-full bg-emerald-500 ring-4 ring-slate-50" /><p className="font-mono text-xs text-emerald-600">{date}</p><h3 className="mt-3 text-lg font-semibold tracking-[-0.02em] text-slate-950">{title}</h3>{description && <p className="mt-3 max-w-xl text-sm leading-7 text-slate-500">{description}</p>}</article>;
}

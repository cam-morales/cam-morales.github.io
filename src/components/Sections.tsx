import { useEffect, useState } from 'react'
import {
  siBruno,
  siClaude,
  siDocker,
  siFastapi,
  siFigma,
  siFirebase,
  siFlask,
  siGit,
  siGithub,
  siJetpackcompose,
  siKotlin,
  siMysql,
  siN8n,
  siOpenrouter,
  siPostman,
  siPython,
  siReact,
  siSqlalchemy,
  siTailwindcss,
  siTypescript,
  siVite,
  siWordpress,
  type SimpleIcon,
} from 'simple-icons'
import { education, experience, moreWork, privateProjects, projects, site, stackGroups, ui } from '../content'
import { useLang } from '../i18n'
import ProjectCard from './ProjectCard'
import { Arrow, Reveal, SectionTitle, Tag } from './ui'

const wrap = 'mx-auto max-w-6xl px-5 md:px-8'

export function Experience() {
  const { t } = useLang()
  return (
    <section className={`${wrap} py-24 md:py-32`}>
      <Reveal>
        <SectionTitle id="experiencia" parts={ui.sections.experience} />
      </Reveal>
      {experience.map((e) => (
        <Reveal key={e.company} className="mt-14">
          <article className="grid gap-8 rounded-3xl border border-line bg-panel/80 p-6 backdrop-blur sm:p-10 lg:grid-cols-[260px_1fr]">
            <div>
              <h3 className="text-2xl font-bold tracking-tight">{e.company}</h3>
              <p className="mt-1 font-mono text-[13px] text-muted">{t(e.place)}</p>
              <ol className="mt-6 space-y-5 border-l border-line pl-5">
                {e.roles.map((r, i) => (
                  <li key={i} className="relative">
                    <span className={`absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full ${i === 0 ? 'bg-accent' : 'bg-line'}`} />
                    <p className="font-mono text-[12px] text-muted">{t(r.period)}</p>
                    <p className="mt-1 text-[15px] font-medium leading-snug text-white">{t(r.title)}</p>
                  </li>
                ))}
              </ol>
            </div>
            <div className="space-y-5">
              {e.paragraphs.map((p, i) => (
                <p key={i} className="text-[16.5px] leading-relaxed text-soft">
                  {t(p)}
                </p>
              ))}
              <div className="flex flex-wrap gap-2 pt-2">
                {e.tags.map((tag) => (
                  <Tag key={tag}>{tag}</Tag>
                ))}
              </div>
            </div>
          </article>
        </Reveal>
      ))}
    </section>
  )
}

export function Projects() {
  const { t } = useLang()
  return (
    <section className={`${wrap} py-24 md:py-32`}>
      <Reveal className="flex flex-wrap items-end justify-between gap-6">
        <SectionTitle id="proyectos" parts={ui.sections.projects} />
        <a
          href={site.github}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-lg border border-line px-4 py-2 font-mono text-[13px] text-white transition hover:border-white/30"
        >
          github.com/cam-morales <Arrow />
        </a>
      </Reveal>
      <div className="mt-14 space-y-8">
        {projects.map((p) => (
          <Reveal key={p.slug}>
            <ProjectCard p={p} />
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-28">
        <SectionTitle parts={ui.sections.private} />
        <p className="mt-6 max-w-2xl text-[16px] leading-relaxed text-muted">{t(ui.privateNote)}</p>
      </Reveal>
      <div className="mt-12 grid gap-8 md:grid-cols-2">
        {privateProjects.map((p, i) => (
          <Reveal key={p.slug} delay={(i % 2) * 120}>
            <ProjectCard p={p} compact />
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-28">
        <SectionTitle parts={ui.sections.more} />
      </Reveal>
      <Reveal className="mt-10">
        <ul className="divide-y divide-line border-y border-line">
          {moreWork.map((m) => (
            <li key={m.title.es} className="grid gap-2 py-6 md:grid-cols-[320px_1fr] md:gap-8">
              <h3 className="text-lg font-semibold text-white">{t(m.title)}</h3>
              <p className="text-[16px] text-soft">{t(m.body)}</p>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  )
}

const iconMap: Record<string, SimpleIcon> = {
  Python: siPython,
  FastAPI: siFastapi,
  Flask: siFlask,
  SQLAlchemy: siSqlalchemy,
  MySQL: siMysql,
  React: siReact,
  TypeScript: siTypescript,
  Vite: siVite,
  'Tailwind CSS': siTailwindcss,
  n8n: siN8n,
  OpenRouter: siOpenrouter,
  'Claude Code': siClaude,
  Kotlin: siKotlin,
  'Jetpack Compose': siJetpackcompose,
  Git: siGit,
  GitHub: siGithub,
  Docker: siDocker,
  Bruno: siBruno,
  Postman: siPostman,
  Firebase: siFirebase,
  WordPress: siWordpress,
  Figma: siFigma,
}

function Icon({ name, className = '' }: { name: string; className?: string }) {
  const ic = iconMap[name]
  if (!ic) return null
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" role="img" aria-label={ic.title}>
      <path d={ic.path} />
    </svg>
  )
}

export function Stack() {
  const { t } = useLang()
  const all = stackGroups.flatMap((g) => g.items).filter((n) => iconMap[n])
  return (
    <section className="py-24 md:py-32">
      <div className={wrap}>
        <Reveal>
          <SectionTitle id="stack" parts={ui.sections.stack} />
        </Reveal>
      </div>
      <Reveal className="marquee mt-14 overflow-hidden border-y border-line py-8">
        <div className="marquee-track flex w-max gap-14 pr-14">
          {[...all, ...all].map((n, i) => (
            <div key={i} className="flex items-center gap-3 text-white/45 transition hover:text-white" aria-hidden={i >= all.length}>
              <Icon name={n} className="h-8 w-8" />
              <span className="font-mono text-[13px]">{n}</span>
            </div>
          ))}
        </div>
      </Reveal>
      <div className={`${wrap} mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3`}>
        {stackGroups.map((g, i) => (
          <Reveal key={g.title.es} delay={i * 80} className={i === stackGroups.length - 1 ? 'sm:col-span-2' : ''}>
            <div className="h-full rounded-2xl border border-line bg-panel/80 p-6 backdrop-blur">
              <h3 className="font-mono text-[12px] uppercase tracking-[0.16em] text-muted">{t(g.title)}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {g.items.map((it) => (
                  <li key={it} className="inline-flex items-center gap-2 rounded-lg border border-line bg-white/[0.03] px-3 py-1.5 text-[14px] text-white">
                    <Icon name={it} className="h-3.5 w-3.5 text-white/60" />
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function useClock() {
  const fmt = () =>
    new Intl.DateTimeFormat('es-CO', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false, timeZone: site.timezone })
      .format(new Date())
      .split(':')
  const [time, setTime] = useState(fmt)
  useEffect(() => {
    const id = setInterval(() => setTime(fmt()), 1000)
    return () => clearInterval(id)
  }, [])
  return time
}

export function About() {
  const { t } = useLang()
  const [h, m, s] = useClock()
  return (
    <section className={`${wrap} py-24 md:py-32`}>
      <div className="grid gap-4 lg:grid-cols-[1fr_1.6fr]">
        <Reveal className="lg:row-span-2">
          <div className="relative flex h-full min-h-[320px] flex-col justify-between overflow-hidden rounded-3xl border border-line bg-panel/80 p-8 backdrop-blur">
            <div aria-hidden className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent/25 blur-3xl" />
            <div aria-hidden className="absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-accent-2/15 blur-3xl" />
            <div className="relative">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">{t(ui.labels.localTime)}</p>
              <p className="mt-2 font-mono text-5xl font-medium tabular-nums tracking-tight text-white">
                {h}:{m}
                <span className="text-2xl text-muted">:{s}</span>
              </p>
              <p className="mt-1 font-mono text-[12px] text-muted">UTC−5</p>
            </div>
            <div className="relative">
              <p className="text-3xl font-bold leading-tight tracking-tight text-white">{site.name}</p>
              <span className="mt-4 inline-flex items-center gap-2 rounded-full border border-ok/30 bg-ok/10 px-3 py-1 font-mono text-[12px] text-ok">
                <span className="h-1.5 w-1.5 rounded-full bg-ok" />
                {t(ui.hero.available)}
              </span>
            </div>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div className="rounded-3xl border border-line bg-panel/80 p-8 backdrop-blur">
            <SectionTitle id="sobre-mi" parts={ui.sections.about} />
            <p className="mt-6 text-[17px] leading-relaxed text-soft">{t(ui.about.text)}</p>
          </div>
        </Reveal>

        <div className="grid gap-4 md:grid-cols-2">
          <Reveal delay={140}>
            <div className="h-full rounded-3xl border border-line bg-panel/80 p-7 backdrop-blur">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">{t(ui.about.details)}</h3>
              <dl className="mt-4 divide-y divide-line">
                {ui.about.rows.map((r) => (
                  <div key={r.k.es} className="flex justify-between gap-4 py-3 text-[14px]">
                    <dt className="text-muted">{t(r.k)}</dt>
                    <dd className="text-right font-medium text-white">{t(r.v)}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
          <Reveal delay={200}>
            <div className="h-full rounded-3xl border border-line bg-panel/80 p-7 backdrop-blur">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">{t(ui.about.education)}</h3>
              <ul className="mt-4 space-y-5">
                {education.map((e) => (
                  <li key={e.title.es}>
                    <p className="text-[15px] font-semibold leading-snug text-white">{t(e.title)}</p>
                    <p className="mt-1 font-mono text-[12px] text-muted">
                      {e.org} · {t(e.meta)}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export function Contact() {
  const { t } = useLang()
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      /* el navegador no permitió copiar */
    }
  }
  return (
    <section className={`${wrap} pb-32 pt-12`}>
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl border border-line bg-panel/80 p-8 backdrop-blur sm:p-14">
          <div aria-hidden className="absolute -right-24 top-0 h-72 w-72 rounded-full bg-accent/20 blur-3xl" />
          <p id="contacto" className="scroll-mt-28 font-mono text-[12px] uppercase tracking-[0.18em] text-muted">
            {t(ui.nav.contact)}
          </p>
          <h2 className="mt-3 text-[clamp(2.6rem,7vw,5rem)] font-bold leading-none tracking-[-0.04em]">{t(ui.contact.title)}</h2>
          <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-soft">{t(ui.contact.text)}</p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${site.email}`}
              className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-ink transition hover:bg-white/85"
            >
              {t(ui.labels.sendEmail)}
            </a>
            <button
              onClick={copy}
              className="inline-flex items-center gap-3 rounded-full border border-white/20 px-5 py-2.5 font-mono text-[13px] text-white transition hover:border-white/40"
            >
              {site.email}
              <span className="text-muted">{copied ? `✓ ${t(ui.labels.copied)}` : t(ui.labels.copy)}</span>
            </button>
          </div>
        </div>
      </Reveal>
    </section>
  )
}

export function Footer() {
  const { t } = useLang()
  return (
    <footer className="rounded-t-[2rem] bg-[#f4f4f6] text-ink">
      <div className={`${wrap} flex flex-col gap-10 py-14 md:flex-row md:items-end md:justify-between`}>
        <div>
          <p className="text-[clamp(2.6rem,8vw,6rem)] font-bold leading-[0.9] tracking-[-0.05em]">
            Camilo
            <br />
            Morales.
          </p>
          <p className="mt-5 font-mono text-[12px] text-black/50">{t(ui.footer.rights)}</p>
        </div>
        <div className="flex items-end gap-10">
          <ul className="space-y-1.5 text-[17px]">
            <li>
              <a className="hover:underline" href={site.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </li>
            <li>
              <a className="hover:underline" href={site.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
            </li>
            <li>
              <a className="hover:underline" href={`mailto:${site.email}`}>
                Email
              </a>
            </li>
          </ul>
          <button
            onClick={() => scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label={t(ui.labels.backToTop)}
            className="flex h-16 w-16 items-center justify-center rounded-full bg-ink text-white transition hover:scale-105"
          >
            <svg viewBox="0 0 20 20" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M10 16V4M4.5 9.5 10 4l5.5 5.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>
    </footer>
  )
}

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
          <article className="grid gap-8 rounded-3xl border border-line bg-panel p-6 sm:p-10 lg:grid-cols-[260px_1fr]">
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
  return (
    <section className={`${wrap} py-24 md:py-32`}>
      <Reveal>
        <SectionTitle id="stack" parts={ui.sections.stack} />
      </Reveal>
      <Reveal className="mt-14">
        <div className="hidden grid-cols-[64px_220px_1fr_240px] gap-6 pb-4 font-mono text-[11px] uppercase tracking-[0.16em] text-muted md:grid">
          <span>#</span>
          <span>{t(ui.labels.area)}</span>
          <span>{t(ui.labels.stack)}</span>
          <span>{t(ui.labels.usedIn)}</span>
        </div>
        <ol className="border-t border-line">
          {stackGroups.map((g, i) => (
            <li
              key={g.title.es}
              className="grid gap-4 border-b border-line py-8 transition-colors hover:bg-white/[0.02] md:grid-cols-[64px_220px_1fr_240px] md:gap-6"
            >
              <span className="font-mono text-[13px] text-accent">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="text-2xl font-bold tracking-tight text-white">{t(g.title)}</h3>
              <ul className="flex flex-wrap gap-x-6 gap-y-3">
                {g.items.map((it) => (
                  <li key={it} className="inline-flex items-center gap-2 text-[15px] text-white/85">
                    <Icon name={it} className="h-[18px] w-[18px] text-white/55" />
                    {it}
                  </li>
                ))}
              </ul>
              <p className="text-[14px] leading-relaxed text-muted">
                <span className="mr-2 font-mono text-[11px] uppercase tracking-[0.14em] text-white/35 md:hidden">{t(ui.labels.usedIn)}:</span>
                {t(g.usedIn)}
              </p>
            </li>
          ))}
        </ol>
      </Reveal>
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
  const [h, m] = useClock()
  return (
    <section className={`${wrap} py-24 md:py-32`}>
      <div className="grid gap-14 lg:grid-cols-[380px_1fr] lg:gap-20">
        <Reveal>
          <figure className="lg:sticky lg:top-28">
            {site.portrait ? (
              <div className="overflow-hidden rounded-2xl border border-line bg-panel p-3">
                <img
                  src={site.portrait}
                  alt={t(ui.about.portraitAlt)}
                  className="aspect-square w-full rounded-xl [image-rendering:pixelated]"
                />
              </div>
            ) : (
              <div className="flex aspect-square items-end rounded-2xl border border-line bg-[radial-gradient(70%_70%_at_30%_20%,#2a1f55_0%,#0c0c10_70%)] p-8">
                <p className="text-5xl font-bold leading-[0.95] tracking-[-0.04em] text-white">
                  Camilo
                  <br />
                  Morales.
                </p>
              </div>
            )}
            <figcaption className="mt-4 flex items-center justify-between font-mono text-[12px] text-muted">
              <span>Bogotá, Colombia</span>
              <span className="tabular-nums">
                {h}:{m} · UTC−5
              </span>
            </figcaption>
          </figure>
        </Reveal>

        <div>
          <Reveal>
            <SectionTitle id="sobre-mi" parts={ui.sections.about} />
            <p className="mt-8 max-w-2xl text-[19px] leading-relaxed text-soft">{t(ui.about.text)}</p>
          </Reveal>

          <Reveal className="mt-14">
            <dl className="grid gap-x-10 sm:grid-cols-2">
              {ui.about.rows.map((r) => (
                <div key={r.k.es} className="border-t border-line py-5">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">{t(r.k)}</dt>
                  <dd className="mt-2 text-[17px] font-medium text-white">{t(r.v)}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal className="mt-10">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">{t(ui.about.education)}</h3>
            <ul className="mt-4">
              {education.map((e) => (
                <li key={e.title.es} className="flex flex-col gap-1 border-t border-line py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                  <p className="text-[17px] font-semibold text-white">{t(e.title)}</p>
                  <p className="shrink-0 font-mono text-[12px] text-muted">
                    {e.org} · {t(e.meta)}
                  </p>
                </li>
              ))}
            </ul>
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
        <div className="relative overflow-hidden rounded-3xl border border-line bg-panel p-8 sm:p-14">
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

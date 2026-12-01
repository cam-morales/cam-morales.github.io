import { useEffect, useState } from 'react'
import {
  siAxios,
  siBrevo,
  siBruno,
  siClaude,
  siCss,
  siDocker,
  siFastapi,
  siFigma,
  siFirebase,
  siFlask,
  siGit,
  siGithub,
  siGoogleanalytics,
  siGooglecalendar,
  siGooglecloud,
  siGooglesheets,
  siGooglesearchconsole,
  siHtml5,
  siJavascript,
  siJetpackcompose,
  siKotlin,
  siMysql,
  siN8n,
  siOpenrouter,
  siPostman,
  siPython,
  siReact,
  siShadcnui,
  siSqlalchemy,
  siSqlite,
  siTailwindcss,
  siTanstack,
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
  TypeScript: siTypescript,
  JavaScript: siJavascript,
  Kotlin: siKotlin,
  HTML: siHtml5,
  CSS: siCss,
  FastAPI: siFastapi,
  Flask: siFlask,
  SQLAlchemy: siSqlalchemy,
  MySQL: siMysql,
  SQLite: siSqlite,
  Firebase: siFirebase,
  React: siReact,
  Vite: siVite,
  'Tailwind CSS': siTailwindcss,
  TanStack: siTanstack,
  'shadcn/ui': siShadcnui,
  Axios: siAxios,
  'Jetpack Compose': siJetpackcompose,
  'Google Calendar API': siGooglecalendar,
  'Google Cloud Run': siGooglecloud,
  'Google Sheets': siGooglesheets,
  Docker: siDocker,
  n8n: siN8n,
  OpenRouter: siOpenrouter,
  'Google Analytics': siGoogleanalytics,
  'Search Console': siGooglesearchconsole,
  Brevo: siBrevo,
  Git: siGit,
  GitHub: siGithub,
  Bruno: siBruno,
  Postman: siPostman,
  'Claude Code': siClaude,
  Figma: siFigma,
  WordPress: siWordpress,
}

// Color de marca; si es muy oscuro para el fondo negro, se aclara.
function brandColor(hex: string) {
  const n = parseInt(hex, 16)
  const r = (n >> 16) & 255
  const g = (n >> 8) & 255
  const b = n & 255
  const lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255
  return lum < 0.28 ? '#e6e8ee' : `#${hex}`
}

function Icon({ name, className = '' }: { name: string; className?: string }) {
  const ic = iconMap[name]
  if (!ic) {
    return (
      <span aria-hidden className={`${className} grid place-items-center rounded-[5px] bg-white/10 font-mono text-[11px] font-semibold text-white/80`}>
        {name[0]}
      </span>
    )
  }
  return (
    <svg viewBox="0 0 24 24" className={className} fill={brandColor(ic.hex)} aria-hidden>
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
        <p className="mt-6 max-w-2xl text-[17px] leading-relaxed text-soft">{t(ui.stackIntro)}</p>
      </Reveal>
      <div className="mt-14 border-t border-line">
        {stackGroups.map((g, i) => (
          <Reveal key={g.title.es}>
            <div className="grid gap-5 border-b border-line py-8 md:grid-cols-[260px_1fr] md:gap-10">
              <div>
                <p className="font-mono text-[12px] text-accent-2">{String(i + 1).padStart(2, '0')}</p>
                <h3 className="mt-1 text-xl font-semibold tracking-tight text-white">{t(g.title)}</h3>
                {g.note && <p className="mt-1 text-[14px] text-muted">{t(g.note)}</p>}
              </div>
              <ul className="flex flex-wrap content-start gap-2.5">
                {g.items.map((n) => (
                  <li
                    key={n}
                    className="inline-flex items-center gap-2.5 rounded-xl border border-line bg-panel px-4 py-2.5 text-[15px] font-medium text-white transition-colors hover:border-white/25"
                  >
                    <Icon name={n} className="h-[18px] w-[18px] shrink-0" />
                    {n}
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
    <footer className="relative border-t border-line bg-[#07080a]">
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent-2/70 to-transparent" />
      <div className={`${wrap} flex flex-col gap-10 py-14 sm:flex-row sm:items-start sm:justify-between`}>
        <div className="flex items-start gap-4">
          <img src={site.portrait} alt="" className="h-14 w-14 rounded-xl border border-line [image-rendering:pixelated]" />
          <div>
            <p className="text-lg font-semibold text-white">{site.name}</p>
            <p className="mt-1 text-[14px] text-muted">{t(ui.footer.role)}</p>
            <a href={`mailto:${site.email}`} className="mt-4 inline-block font-mono text-[13px] text-accent-2 hover:underline">
              {site.email}
            </a>
          </div>
        </div>
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">{t(ui.footer.elsewhere)}</p>
          <ul className="mt-4 space-y-2 text-[15px]">
            <li>
              <a className="inline-flex items-center gap-2 text-soft transition hover:text-white" href={site.linkedin} target="_blank" rel="noreferrer">
                LinkedIn <Arrow />
              </a>
            </li>
            <li>
              <a className="inline-flex items-center gap-2 text-soft transition hover:text-white" href={site.github} target="_blank" rel="noreferrer">
                GitHub <Arrow />
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className={`${wrap} flex flex-col gap-3 border-t border-line py-6 font-mono text-[12px] text-muted sm:flex-row sm:items-center sm:justify-between`}>
        <span>
          © {new Date().getFullYear()} {site.name}
        </span>
        <button onClick={() => scrollTo({ top: 0, behavior: 'smooth' })} className="text-left transition hover:text-white">
          ↑ {t(ui.labels.backToTop)}
        </button>
      </div>
    </footer>
  )
}

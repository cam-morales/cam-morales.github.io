import { useEffect } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { privateProjects, ui } from '../content'
import { useLang } from '../i18n'
import { ProjectVisual } from '../components/ProjectCard'
import { Badge, Reveal, useGoToSection } from '../components/ui'

// Ficha de un proyecto sin captura. Orden pensado para entenderlo en segundos:
// qué es (una frase) y sus cifras, cómo funciona (diagrama), antes y ahora,
// y por qué está hecho así.
export default function CaseStudy() {
  const { slug } = useParams()
  const { t } = useLang()
  const go = useGoToSection()
  const idx = privateProjects.findIndex((p) => p.slug === slug)
  const p = privateProjects[idx]

  useEffect(() => {
    scrollTo({ top: 0 })
  }, [slug])

  useEffect(() => {
    if (p) document.title = `${t(p.title)} · Camilo Morales`
    return () => {
      document.title = 'Camilo Morales'
    }
  }, [p, t])

  if (!p || !p.caseStudy) return <Navigate to="/" replace />
  const cs = p.caseStudy
  const next = privateProjects[(idx + 1) % privateProjects.length]
  const label = 'font-mono text-[11px] uppercase tracking-[0.16em] text-muted'

  return (
    <main className="mx-auto max-w-5xl px-5 pb-28 pt-32 md:px-8">
      <button onClick={() => go('proyectos')} className="font-mono text-[13px] text-muted transition hover:text-white">
        ← {t(ui.labels.back)}
      </button>

      {/* Qué es */}
      <Reveal className="mt-10">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono text-[13px] text-accent">{t(cs.eyebrow)}</span>
          {p.badge && <Badge>{t(ui.labels[p.badge])}</Badge>}
        </div>
        <h1 className="mt-4 text-[clamp(2.4rem,6vw,4.4rem)] font-bold leading-[0.98] tracking-[-0.04em]">{t(p.title)}</h1>
        <p className="mt-6 max-w-3xl text-[clamp(1.15rem,2vw,1.4rem)] leading-snug text-white/85">{t(cs.pitch)}</p>
      </Reveal>

      {/* Cifras y datos básicos */}
      <Reveal className="mt-10">
        <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-[repeat(auto-fit,minmax(170px,1fr))]">
          {cs.metrics.map((m) => (
            <div key={m.value + m.label.es} className="bg-panel p-5">
              <p className="text-3xl font-bold tracking-tight text-accent-2">{m.value}</p>
              <p className="mt-1 text-[13.5px] text-muted">{t(m.label)}</p>
            </div>
          ))}
          {[
            [ui.labels.runsOn, cs.runsOn],
            [ui.labels.period, cs.period],
            [ui.labels.access, cs.access],
          ].map(([k, v]) => (
            <div key={k.es} className="bg-panel p-5">
              <p className={label}>{t(k)}</p>
              <p className="mt-2 text-[15px] font-medium text-white">{t(v)}</p>
            </div>
          ))}
        </div>
      </Reveal>

      {/* Cómo funciona */}
      <Reveal className="mt-16">
        <p className={label}>{t(ui.labels.how)}</p>
        <div className="mt-4 rounded-3xl border border-line bg-panel p-3 sm:p-4">
          <ProjectVisual visual={p.visual} />
        </div>
      </Reveal>

      {/* Antes y ahora */}
      <Reveal className="mt-16">
        <div className="grid gap-3 md:grid-cols-2">
          <div className="rounded-2xl border border-line bg-panel p-7">
            <p className={label}>{t(ui.labels.before)}</p>
            <p className="mt-3 text-[16.5px] leading-relaxed text-soft">{t(cs.before)}</p>
          </div>
          <div className="rounded-2xl border border-accent-2/40 bg-panel p-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent-2">{t(ui.labels.after)}</p>
            <p className="mt-3 text-[16.5px] leading-relaxed text-white">{t(cs.after)}</p>
          </div>
        </div>
      </Reveal>

      {/* Por qué está hecho así */}
      <Reveal className="mt-16">
        <h2 className="text-[clamp(1.6rem,3vw,2.1rem)] font-bold tracking-tight text-white">{t(ui.labels.decisions)}</h2>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {cs.decisions.map((d, i) => (
            <div key={i} className="rounded-2xl border border-line bg-panel p-6">
              <p className="text-[16.5px] font-semibold text-white">{t(d.t)}</p>
              <p className="mt-2 text-[15px] leading-relaxed text-soft">{t(d.d)}</p>
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal className="mt-24">
        <Link
          to={`/proyectos/${next.slug}`}
          className="group flex items-center justify-between gap-6 rounded-3xl border border-line bg-panel p-8 transition hover:border-white/25"
        >
          <div>
            <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-muted">{t(ui.labels.next)}</p>
            <p className="mt-2 text-2xl font-bold tracking-tight text-white">{t(next.title)}</p>
          </div>
          <span className="text-3xl text-muted transition group-hover:translate-x-1 group-hover:text-white">→</span>
        </Link>
      </Reveal>
    </main>
  )
}

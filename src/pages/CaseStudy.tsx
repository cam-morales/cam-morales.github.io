import { useEffect } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { privateProjects, ui } from '../content'
import { useLang } from '../i18n'
import { ProjectVisual } from '../components/ProjectCard'
import { Badge, Reveal, Tag, useGoToSection } from '../components/ui'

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
      document.title = 'Camilo Morales · Desarrollador Full Stack'
    }
  }, [p, t])

  if (!p || !p.caseStudy) return <Navigate to="/" replace />
  const cs = p.caseStudy
  const next = privateProjects[(idx + 1) % privateProjects.length]

  return (
    <main className="mx-auto max-w-5xl px-5 pb-28 pt-32 md:px-8">
      <button onClick={() => go('proyectos')} className="font-mono text-[13px] text-muted transition hover:text-white">
        ← {t(ui.labels.back)}
      </button>

      <Reveal className="mt-10">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono text-[13px] text-accent">{t(cs.eyebrow)}</span>
          {p.badge && <Badge>{t(ui.labels[p.badge])}</Badge>}
        </div>
        <h1 className="mt-4 text-[clamp(2.4rem,6vw,4.4rem)] font-bold leading-[0.98] tracking-[-0.04em]">{t(p.title)}</h1>
        <p className="mt-6 max-w-3xl text-[18px] leading-relaxed text-soft">{t(p.summary)}</p>
      </Reveal>

      <Reveal className="mt-10">
        <dl className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
          {[
            [ui.labels.role, cs.role],
            [ui.labels.period, cs.period],
            [ui.labels.access, cs.access],
          ].map(([k, v]) => (
            <div key={k.es} className="bg-panel p-5">
              <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">{t(k)}</dt>
              <dd className="mt-2 text-[15px] font-medium text-white">{t(v)}</dd>
            </div>
          ))}
        </dl>
      </Reveal>

      <Reveal className="mt-8">
        <div className="rounded-3xl border border-line bg-panel/80 p-3 sm:p-4">
          <ProjectVisual visual={p.visual} />
        </div>
      </Reveal>

      <div className="mt-20 grid gap-16">
        <Reveal>
          <section className="grid gap-6 md:grid-cols-[220px_1fr]">
            <h2 className="text-2xl font-bold tracking-tight">{t(cs.context.title)}</h2>
            <p className="text-[17px] leading-relaxed text-soft">{t(cs.context.body)}</p>
          </section>
        </Reveal>

        <Reveal>
          <section className="grid gap-6 md:grid-cols-[220px_1fr]">
            <h2 className="text-2xl font-bold tracking-tight">{t(cs.steps.title)}</h2>
            <ol className="grid gap-3 sm:grid-cols-2">
              {cs.steps.items.map((s, i) => (
                <li key={i} className="rounded-2xl border border-line bg-panel/80 p-5">
                  <p className="font-mono text-[12px] text-accent">{String(i + 1).padStart(2, '0')}</p>
                  <p className="mt-2 text-[16px] font-semibold text-white">{t(s.t)}</p>
                  <p className="mt-1.5 text-[14.5px] leading-relaxed text-soft">{t(s.d)}</p>
                </li>
              ))}
            </ol>
          </section>
        </Reveal>

        <Reveal>
          <section className="grid gap-6 md:grid-cols-[220px_1fr]">
            <h2 className="text-2xl font-bold tracking-tight">{t(cs.deploy.title)}</h2>
            <ul className="space-y-3">
              {cs.deploy.items.map((d, i) => (
                <li key={i} className="flex gap-3 text-[16px] leading-relaxed text-soft">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-2" />
                  {t(d)}
                </li>
              ))}
            </ul>
          </section>
        </Reveal>

        <Reveal>
          <section className="grid gap-6 md:grid-cols-[220px_1fr]">
            <h2 className="text-2xl font-bold tracking-tight">{t(ui.labels.result)}</h2>
            <div className="grid gap-3 sm:grid-cols-3">
              {cs.result.map((r) => (
                <div key={r.value + r.label.es} className="rounded-2xl border border-line bg-panel/80 p-5">
                  <p className="text-4xl font-bold tracking-tight text-white">{r.value}</p>
                  <p className="mt-1 text-[14px] text-muted">{t(r.label)}</p>
                </div>
              ))}
            </div>
          </section>
        </Reveal>

        <Reveal>
          <section className="grid gap-6 md:grid-cols-[220px_1fr]">
            <h2 className="text-2xl font-bold tracking-tight">{t(ui.labels.stack)}</h2>
            <div className="flex flex-wrap gap-2">
              {cs.stack.map((s) => (
                <Tag key={s}>{s}</Tag>
              ))}
            </div>
          </section>
        </Reveal>
      </div>

      <Reveal className="mt-24">
        <Link
          to={`/proyectos/${next.slug}`}
          className="group flex items-center justify-between gap-6 rounded-3xl border border-line bg-panel/80 p-8 transition hover:border-white/25"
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

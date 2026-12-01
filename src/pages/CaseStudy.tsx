import { useEffect, useState, type ReactNode } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { privateProjects, ui } from '../content'
import { useLang } from '../i18n'
import { ProjectVisual } from '../components/ProjectCard'
import { Badge, Reveal, useGoToSection } from '../components/ui'

type L = { es: string; en: string }

function Section({ id, n, title, children }: { id: string; n: number; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-28">
      <Reveal>
        <p className="font-mono text-[12px] text-accent-2">{String(n).padStart(2, '0')}</p>
        <h2 className="mt-1 text-[clamp(1.6rem,3vw,2.1rem)] font-bold tracking-tight text-white">{title}</h2>
        <div className="mt-6">{children}</div>
      </Reveal>
    </section>
  )
}

export default function CaseStudy() {
  const { slug } = useParams()
  const { t } = useLang()
  const go = useGoToSection()
  const idx = privateProjects.findIndex((p) => p.slug === slug)
  const p = privateProjects[idx]
  const [active, setActive] = useState('problema')

  useEffect(() => {
    scrollTo({ top: 0 })
  }, [slug])

  useEffect(() => {
    if (p) document.title = `${t(p.title)} · Camilo Morales`
    return () => {
      document.title = 'Camilo Morales'
    }
  }, [p, t])

  // Resalta en el índice la sección que se está leyendo.
  useEffect(() => {
    const els = [...document.querySelectorAll<HTMLElement>('main section[id]')]
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (vis[0]) setActive(vis[0].target.id)
      },
      { rootMargin: '-25% 0px -60% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [slug])

  if (!p || !p.caseStudy) return <Navigate to="/" replace />
  const cs = p.caseStudy
  const next = privateProjects[(idx + 1) % privateProjects.length]

  const sections: [string, L][] = [
    ['problema', ui.labels.problem],
    ['solucion', ui.labels.solution],
    ['funcionamiento', cs.flow.title],
    ['decisiones', ui.labels.decisions],
    ['despliegue', cs.deploy.title],
    ['aporte', ui.labels.contribution],
    ['resultados', ui.labels.results],
    ['tecnologias', ui.labels.techUse],
  ]
  const scrollToId = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <main className="mx-auto max-w-6xl px-5 pb-28 pt-32 md:px-8">
      <button onClick={() => go('proyectos')} className="font-mono text-[13px] text-muted transition hover:text-white">
        ← {t(ui.labels.back)}
      </button>

      {/* Encabezado */}
      <Reveal className="mt-10 max-w-4xl">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono text-[13px] text-accent">{t(cs.eyebrow)}</span>
          {p.badge && <Badge>{t(ui.labels[p.badge])}</Badge>}
        </div>
        <h1 className="mt-4 text-[clamp(2.4rem,6vw,4.4rem)] font-bold leading-[0.98] tracking-[-0.04em]">{t(p.title)}</h1>
        <p className="mt-6 text-[18px] leading-relaxed text-soft">{t(p.summary)}</p>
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
        <div className="rounded-3xl border border-line bg-panel p-3 sm:p-4">
          <ProjectVisual visual={p.visual} />
        </div>
      </Reveal>

      {/* En resumen: problema, solución y resultado de un vistazo */}
      <Reveal className="mt-14">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">{t(ui.labels.summary)}</p>
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {[
            [ui.labels.problem, cs.tldr.problem, 'border-line'],
            [ui.labels.solution, cs.tldr.solution, 'border-line'],
            [ui.labels.results, cs.tldr.result, 'border-accent-2/40'],
          ].map(([k, v, border]) => (
            <div key={(k as L).es} className={`rounded-2xl border ${border as string} bg-panel p-6`}>
              <p className="font-mono text-[12px] text-accent">{t(k as L)}</p>
              <p className="mt-3 text-[16.5px] leading-relaxed text-white">{t(v as L)}</p>
            </div>
          ))}
        </div>
      </Reveal>

      <div className="mt-20 grid gap-12 lg:grid-cols-[210px_1fr] lg:gap-16">
        {/* Índice de la ficha */}
        <nav aria-label={t(ui.labels.onThisPage)} className="hidden lg:block">
          <div className="sticky top-28">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">{t(ui.labels.onThisPage)}</p>
            <ol className="mt-4 space-y-1 border-l border-line">
              {sections.map(([id, label], i) => (
                <li key={id}>
                  <button
                    onClick={() => scrollToId(id)}
                    className={`-ml-px flex w-full gap-3 border-l py-1.5 pl-4 text-left text-[14px] transition ${
                      active === id ? 'border-accent-2 text-white' : 'border-transparent text-muted hover:text-soft'
                    }`}
                  >
                    <span className="font-mono text-[11px] leading-[21px] text-muted">{String(i + 1).padStart(2, '0')}</span>
                    {t(label)}
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </nav>

        <div className="grid gap-20">
          <Section id="problema" n={1} title={t(ui.labels.problem)}>
            <div className="max-w-3xl space-y-4">
              {cs.problem.map((par, i) => (
                <p key={i} className="text-[17px] leading-relaxed text-soft">
                  {t(par)}
                </p>
              ))}
            </div>
          </Section>

          <Section id="solucion" n={2} title={t(ui.labels.solution)}>
            <div className="max-w-3xl space-y-4">
              {cs.solution.map((par, i) => (
                <p key={i} className="text-[17px] leading-relaxed text-soft">
                  {t(par)}
                </p>
              ))}
            </div>
          </Section>

          <Section id="funcionamiento" n={3} title={t(cs.flow.title)}>
            <ol className="relative max-w-3xl">
              {cs.flow.items.map((s, i) => (
                <li key={i} className="relative grid grid-cols-[36px_1fr] gap-5 pb-7 last:pb-0">
                  {i < cs.flow.items.length - 1 && (
                    <span aria-hidden className="absolute left-[17px] top-9 bottom-0 w-px bg-line" />
                  )}
                  <span className="relative z-10 grid h-9 w-9 place-items-center rounded-full border border-line bg-panel font-mono text-[12px] text-accent-2">
                    {i + 1}
                  </span>
                  <div className="pt-1.5">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <p className="text-[17px] font-semibold text-white">{t(s.t)}</p>
                      {s.tool && (
                        <span className="rounded-full border border-line px-2.5 py-0.5 font-mono text-[11px] text-muted">{s.tool}</span>
                      )}
                    </div>
                    <p className="mt-1.5 text-[15.5px] leading-relaxed text-soft">{t(s.d)}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Section>

          <Section id="decisiones" n={4} title={t(ui.labels.decisions)}>
            <div className="grid gap-3 sm:grid-cols-2">
              {cs.decisions.map((d, i) => (
                <div key={i} className="rounded-2xl border border-line bg-panel p-6">
                  <p className="text-[16.5px] font-semibold text-white">{t(d.t)}</p>
                  <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.16em] text-accent">{t(ui.labels.why)}</p>
                  <p className="mt-1 text-[15px] leading-relaxed text-soft">{t(d.d)}</p>
                </div>
              ))}
            </div>
          </Section>

          <Section id="despliegue" n={5} title={t(cs.deploy.title)}>
            <ul className="max-w-3xl space-y-3">
              {cs.deploy.items.map((d, i) => (
                <li key={i} className="flex gap-3 text-[16px] leading-relaxed text-soft">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-2" />
                  {t(d)}
                </li>
              ))}
            </ul>
          </Section>

          <Section id="aporte" n={6} title={t(ui.labels.contribution)}>
            <ul className="max-w-3xl space-y-3">
              {cs.contribution.map((d, i) => (
                <li key={i} className="flex gap-3 text-[16px] leading-relaxed text-white">
                  <span className="mt-[3px] text-accent-2">✓</span>
                  {t(d)}
                </li>
              ))}
            </ul>
          </Section>

          <Section id="resultados" n={7} title={t(ui.labels.results)}>
            <div className="grid gap-3 sm:grid-cols-3">
              {cs.result.map((r) => (
                <div key={r.value + r.label.es} className="rounded-2xl border border-line bg-panel p-6">
                  <p className="text-4xl font-bold tracking-tight text-white">{r.value}</p>
                  <p className="mt-1 text-[14px] text-muted">{t(r.label)}</p>
                </div>
              ))}
            </div>
          </Section>

          <Section id="tecnologias" n={8} title={t(ui.labels.techUse)}>
            <dl className="overflow-hidden rounded-2xl border border-line">
              {cs.stack.map((s, i) => (
                <div key={s.name} className={`grid gap-1 bg-panel px-6 py-4 sm:grid-cols-[220px_1fr] sm:gap-6 ${i ? 'border-t border-line' : ''}`}>
                  <dt className="text-[15px] font-semibold text-white">{s.name}</dt>
                  <dd className="text-[15px] text-soft">{t(s.use)}</dd>
                </div>
              ))}
            </dl>
          </Section>
        </div>
      </div>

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

import { Link } from 'react-router-dom'
import { ui, type Project, type Visual } from '../content'
import { useLang } from '../i18n'
import { Diagram } from './Diagrams'
import { Arrow, Badge, Tag } from './ui'

function BrowserFrame({ domain, src, alt }: { domain: string; src: string; alt: string }) {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-[#0e0e13]">
      <div className="flex items-center gap-3 border-b border-line px-4 py-2.5">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        </div>
        <div className="mx-auto truncate rounded-md bg-white/[0.05] px-3 py-1 font-mono text-[12px] text-muted">{domain}</div>
        <div className="w-10" />
      </div>
      <img src={src} alt={alt} loading="lazy" className="aspect-[16/10] w-full object-cover object-top" />
    </div>
  )
}

function Phones({ srcs, alt }: { srcs: string[]; alt: string }) {
  return (
    <div className="flex aspect-[16/10] items-center justify-center gap-3 overflow-hidden rounded-xl border border-line bg-[radial-gradient(60%_80%_at_50%_100%,#2a1f55_0%,#0e0e13_70%)] px-4 pt-6 sm:gap-5">
      {srcs.map((s, i) => (
        <img
          key={s}
          src={s}
          alt={i === 0 ? alt : ''}
          loading="lazy"
          className={`w-[28%] max-w-[180px] rounded-[18px] border border-white/10 shadow-2xl shadow-black/60 ${i === 1 ? '-translate-y-3' : 'translate-y-6'}`}
        />
      ))}
    </div>
  )
}

export function ProjectVisual({ visual }: { visual: Visual }) {
  const { t } = useLang()
  if (visual.kind === 'browser') return <BrowserFrame domain={visual.domain} src={visual.src} alt={t(visual.alt)} />
  if (visual.kind === 'phones') return <Phones srcs={visual.srcs} alt={t(visual.alt)} />
  return (
    <div className="overflow-hidden rounded-xl border border-line">
      <div className="aspect-[16/10]">
        <Diagram id={visual.id} />
      </div>
    </div>
  )
}

export default function ProjectCard({ p, compact }: { p: Project; compact?: boolean }) {
  const { t } = useLang()
  const caseLink = p.caseStudy ? `/proyectos/${p.slug}` : null

  return (
    <article
      className={`group grid overflow-hidden rounded-3xl border border-line bg-panel/80 backdrop-blur transition duration-500 hover:border-white/20 ${
        compact ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-[1.45fr_1fr]'
      }`}
    >
      <div className={`p-3 sm:p-4 ${compact ? '' : 'lg:border-r lg:border-line'}`}>
        {caseLink ? (
          <Link to={caseLink} className="block transition duration-500 group-hover:scale-[1.01]" aria-label={t(p.title)}>
            <ProjectVisual visual={p.visual} />
          </Link>
        ) : (
          <div className="transition duration-500 group-hover:scale-[1.01]">
            <ProjectVisual visual={p.visual} />
          </div>
        )}
      </div>

      <div className="flex flex-col gap-5 p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-2 font-mono text-[13px] text-accent">
            <span className="h-2 w-2 rounded-full bg-accent" />
            {p.lang}
          </span>
          {p.badge && <Badge>{t(ui.labels[p.badge])}</Badge>}
        </div>
        <h3 className="text-2xl font-bold tracking-[-0.02em] text-white sm:text-[28px]">{t(p.title)}</h3>
        <p className="text-[15.5px] leading-relaxed text-soft">{t(p.summary)}</p>
        <div className="flex flex-wrap gap-2">
          {p.tags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </div>
        <div className="mt-auto flex flex-wrap gap-3 pt-2">
          {p.links?.map((l) => (
            <a
              key={l.href}
              href={l.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-line bg-white/[0.03] px-4 py-2 font-mono text-[13px] text-white transition hover:border-white/30"
            >
              {l.label === 'viewSite' ? l.href.replace('https://', '') : t(ui.labels[l.label])}
              <Arrow />
            </a>
          ))}
          {caseLink && (
            <Link
              to={caseLink}
              className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2 font-mono text-[13px] font-medium text-ink transition hover:bg-white/85"
            >
              {t(ui.labels.readCase)} →
            </Link>
          )}
        </div>
      </div>
    </article>
  )
}

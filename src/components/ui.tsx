import { useEffect, useRef, type ReactNode } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import type { L } from '../content'
import { useLang } from '../i18n'

/** Añade la clase `in` cuando el elemento entra en pantalla. */
export function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add('in')
          io.disconnect()
        }
      },
      { threshold: 0.12 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  )
}

/** Título en dos tonos: primera parte gris, segunda blanca. */
export function SectionTitle({ parts, id }: { parts: L[]; id?: string }) {
  const { t } = useLang()
  return (
    <h2 id={id} className="scroll-mt-28 text-[clamp(2.6rem,7vw,5.2rem)] font-bold leading-[0.95] tracking-[-0.04em]">
      <span className="block text-muted">{t(parts[0])}</span>
      <span className="block text-white">{t(parts[1])}</span>
    </h2>
  )
}

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-full border border-line bg-white/[0.03] px-3 py-1 font-mono text-[12px] text-soft">{children}</span>
  )
}

export function Badge({ children, tone = 'muted' }: { children: ReactNode; tone?: 'muted' | 'ok' | 'accent' }) {
  const cls =
    tone === 'ok'
      ? 'border-ok/30 bg-ok/10 text-ok'
      : tone === 'accent'
        ? 'border-accent/30 bg-accent/10 text-accent'
        : 'border-line bg-white/[0.04] text-soft'
  return <span className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[12px] ${cls}`}>{children}</span>
}

export function ButtonLink({ href, children, primary }: { href: string; children: ReactNode; primary?: boolean }) {
  const ext = href.startsWith('http') || href.startsWith('mailto:')
  return (
    <a
      href={href}
      target={href.startsWith('http') ? '_blank' : undefined}
      rel={ext ? 'noreferrer' : undefined}
      className={
        primary
          ? 'inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-ink transition hover:bg-white/85'
          : 'inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-white backdrop-blur transition hover:border-white/40 hover:bg-white/10'
      }
    >
      {children}
    </a>
  )
}

export function Arrow({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={`h-3.5 w-3.5 ${className}`} fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M4 12 12 4M5.5 4H12v6.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/** Navega a una sección de la portada desde cualquier página. */
export function useGoToSection() {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  return (id: string) => {
    const go = () => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    if (pathname !== '/') {
      navigate('/')
      setTimeout(go, 60)
    } else go()
  }
}

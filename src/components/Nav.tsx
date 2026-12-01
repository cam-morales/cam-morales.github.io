import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { site, ui } from '../content'
import { useLang } from '../i18n'
import { useGoToSection } from './ui'

const items = [
  ['experiencia', ui.nav.experience],
  ['proyectos', ui.nav.projects],
  ['stack', ui.nav.stack],
  ['sobre-mi', ui.nav.about],
  ['contacto', ui.nav.contact],
] as const

export default function Nav() {
  const { lang, setLang, t } = useLang()
  const go = useGoToSection()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const bar = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // La línea de progreso se actualiza directo en el DOM (sin re-render) una vez por cuadro.
    let frame = 0
    const update = () => {
      frame = 0
      setScrolled(scrollY > 40)
      const max = document.documentElement.scrollHeight - innerHeight
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`
    }
    const on = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    addEventListener('scroll', on, { passive: true })
    addEventListener('resize', on)
    return () => {
      removeEventListener('scroll', on)
      removeEventListener('resize', on)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open ? 'border-b border-white/10 bg-ink/70 backdrop-blur-xl' : 'border-b border-transparent'
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8">
        <Link to="/" onClick={() => scrollTo({ top: 0 })} className="text-[15px] font-semibold tracking-tight text-white">
          {site.name}
        </Link>

        <ul className="hidden items-center gap-7 md:flex">
          {items.map(([id, label]) => (
            <li key={id}>
              <button onClick={() => go(id)} className="text-sm text-white/70 transition hover:text-white">
                {t(label)}
              </button>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <div className="flex rounded-full border border-white/15 p-0.5 font-mono text-[12px]" role="group" aria-label="Idioma / Language">
            {(['es', 'en'] as const).map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                aria-pressed={lang === l}
                className={`rounded-full px-2.5 py-1 uppercase transition ${lang === l ? 'bg-white text-ink' : 'text-white/60 hover:text-white'}`}
              >
                {l}
              </button>
            ))}
          </div>
          <button
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 md:hidden"
            onClick={() => setOpen(!open)}
            aria-label="Menú"
            aria-expanded={open}
          >
            <svg viewBox="0 0 20 20" className="h-4 w-4" stroke="currentColor" strokeWidth="1.6" fill="none">
              {open ? <path d="M5 5l10 10M15 5 5 15" /> : <path d="M3 6h14M3 10h14M3 14h14" />}
            </svg>
          </button>
        </div>
      </nav>

      {/* Línea de progreso de lectura, en el borde inferior del encabezado */}
      <div
        ref={bar}
        aria-hidden
        className={`absolute inset-x-0 -bottom-px h-[2px] origin-left bg-gradient-to-r from-accent-2/20 via-accent-2/70 to-accent-2 transition-opacity duration-300 ${
          scrolled ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ transform: 'scaleX(0)' }}
      />

      {open && (
        <ul className="border-t border-white/10 px-5 pb-5 md:hidden">
          {items.map(([id, label]) => (
            <li key={id}>
              <button
                onClick={() => {
                  setOpen(false)
                  go(id)
                }}
                className="w-full py-3 text-left text-lg text-white/85"
              >
                {t(label)}
              </button>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}

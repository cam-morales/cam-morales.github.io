import { useEffect, useState } from 'react'
import { site, ui } from '../content'
import { useLang } from '../i18n'
import { Arrow, useGoToSection } from './ui'
import HeroCanvas from './HeroCanvas'

function useTyped(text: string, start: boolean) {
  const [out, setOut] = useState('')
  useEffect(() => {
    if (!start) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setOut(text)
      return
    }
    setOut('')
    let i = 0
    const id = setInterval(() => {
      i++
      setOut(text.slice(0, i))
      if (i >= text.length) clearInterval(id)
    }, 55)
    return () => clearInterval(id)
  }, [text, start])
  return out
}

export default function Hero({ ready = true }: { ready?: boolean }) {
  const { t } = useLang()
  const go = useGoToSection()
  const role = useTyped(t(ui.hero.role), ready)

  return (
    <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden">
      <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden">
        <HeroCanvas />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-ink" />
      </div>

      <div className="mx-auto w-full max-w-6xl px-5 pb-20 pt-28 md:px-8">
        <p className="mb-6 font-mono text-[13px] uppercase tracking-[0.18em] text-white/70">{t(ui.hero.eyebrow)}</p>
        <h1 className="font-bold leading-[0.92] tracking-[-0.045em]">
          <span className="block text-[clamp(2.8rem,8vw,6.5rem)] text-white/55">{t(ui.hero.hello)}</span>
          <span className="block text-[clamp(2.8rem,8vw,6.5rem)] text-white">{site.name}.</span>
          <span className="caret mt-3 block min-h-[1.2em] text-[clamp(1.6rem,4.2vw,3.2rem)] font-semibold tracking-[-0.03em] text-white/60">
            {role}
          </span>
        </h1>
        <p className="mt-7 max-w-xl text-[17px] leading-relaxed text-white/80 md:text-lg">{t(ui.hero.line)}</p>

        <div className="mt-9 flex flex-wrap items-center gap-3">
          <button
            onClick={() => go('proyectos')}
            className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-ink transition hover:bg-white/85"
          >
            {t(ui.hero.cta)}
          </button>
          <a
            href={site.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-white/25"
          >
            GitHub <Arrow />
          </a>
          <a
            href={site.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-white/25"
          >
            LinkedIn <Arrow />
          </a>
          <span className="ml-1 inline-flex items-center gap-2 rounded-full bg-ink/60 px-3 py-1.5 font-mono text-[12px] text-ok">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ok opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-ok" />
            </span>
            {t(ui.hero.available)}
          </span>
        </div>
      </div>
    </section>
  )
}

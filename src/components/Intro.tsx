import { useEffect, useState } from 'react'
import { site } from '../content'

// Animación de entrada: tres paneles oscuros con el nombre escribiéndose en el
// centro y una barra de progreso; luego los paneles suben uno tras otro.
// Se muestra una vez por sesión del navegador.

const TYPE_MS = 55
const HOLD_MS = 350
const EXIT_MS = 1100

export default function Intro({ onDone }: { onDone: () => void }) {
  const name = `${site.name}.`
  const [typed, setTyped] = useState('')
  const [exiting, setExiting] = useState(false)
  const [gone, setGone] = useState(false)

  useEffect(() => {
    // Se bloquea el scroll sin ocultar la barra: si se ocultara, la página
    // cambiaría de ancho al terminar la intro y daría un salto.
    const block = (e: Event) => e.preventDefault()
    const keys = (e: KeyboardEvent) => {
      if ([' ', 'PageDown', 'PageUp', 'ArrowDown', 'ArrowUp', 'Home', 'End'].includes(e.key)) e.preventDefault()
    }
    const unlock = () => {
      window.removeEventListener('wheel', block)
      window.removeEventListener('touchmove', block)
      window.removeEventListener('keydown', keys)
    }
    window.addEventListener('wheel', block, { passive: false })
    window.addEventListener('touchmove', block, { passive: false })
    window.addEventListener('keydown', keys)
    let i = 0
    const timers: number[] = []
    const id = window.setInterval(() => {
      i++
      setTyped(name.slice(0, i))
      if (i >= name.length) {
        clearInterval(id)
        timers.push(
          window.setTimeout(() => {
            setExiting(true)
            document.documentElement.classList.remove('pre-intro')
            onDone()
            timers.push(
              window.setTimeout(() => {
                setGone(true)
                unlock()
              }, EXIT_MS),
            )
          }, HOLD_MS),
        )
      }
    }, TYPE_MS)
    return () => {
      clearInterval(id)
      timers.forEach(clearTimeout)
      unlock()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  if (gone) return null
  const total = name.length * TYPE_MS + HOLD_MS

  return (
    <div aria-hidden className="fixed inset-0 z-[100] flex">
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className="relative h-full flex-1 bg-[#1c1c20] will-change-transform"
          style={{
            margin: '0 -2px',
            transform: exiting ? 'translateY(-100%)' : 'translateY(0)',
            transition: `transform 0.8s cubic-bezier(0.76, 0, 0.24, 1) ${i * 0.12}s`,
            zIndex: 3 - i,
          }}
        >
          {i === 1 && (
            <span className="caret absolute inset-0 flex items-center justify-center whitespace-nowrap text-[clamp(1.4rem,4vw,2.6rem)] font-medium tracking-tight text-white">
              {typed}
            </span>
          )}
        </div>
      ))}
      <div
        className="absolute bottom-0 left-0 h-[3px] bg-gradient-to-r from-accent to-accent-2"
        style={{
          animation: `intro-bar ${total}ms linear forwards`,
          opacity: exiting ? 0 : 1,
          transition: 'opacity .3s',
        }}
      />
    </div>
  )
}

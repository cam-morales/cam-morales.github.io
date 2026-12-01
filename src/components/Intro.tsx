import { useEffect, useState } from 'react'
import { site } from '../content'

// Animación de entrada: tres paneles azul noche con el nombre escribiéndose en el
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
    document.documentElement.style.overflow = 'hidden'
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
            onDone()
            timers.push(
              window.setTimeout(() => {
                setGone(true)
                document.documentElement.style.overflow = ''
              }, EXIT_MS),
            )
          }, HOLD_MS),
        )
      }
    }, TYPE_MS)
    return () => {
      clearInterval(id)
      timers.forEach(clearTimeout)
      document.documentElement.style.overflow = ''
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
          className="relative h-full flex-1 will-change-transform"
          style={{
            // Un solo degradado azul repartido entre los tres paneles: cada uno
            // muestra su tercio, así se ve continuo hasta que suben.
            backgroundImage:
              'radial-gradient(ellipse 30% 45% at 50% 48%, rgba(59,130,246,0.38), transparent 70%), linear-gradient(165deg, #060d1f 0%, #0b1a3d 50%, #0a2547 100%)',
            backgroundSize: '300% 100%',
            backgroundPosition: `${i * 50}% 0`,
            margin: '0 -2px',
            transform: exiting ? 'translateY(-100%)' : 'translateY(0)',
            transition: `transform 0.8s cubic-bezier(0.76, 0, 0.24, 1) ${i * 0.12}s`,
            zIndex: 3 - i,
          }}
        >
          {i === 1 && (
            <span className="caret after:!bg-[#60a5fa] absolute inset-0 flex items-center justify-center whitespace-nowrap text-[clamp(1.4rem,4vw,2.6rem)] font-medium tracking-tight text-white">
              {typed}
            </span>
          )}
        </div>
      ))}
      <div
        className="absolute bottom-0 left-0 h-[3px] bg-gradient-to-r from-[#3b82f6] via-[#38bdf8] to-accent-2 shadow-[0_0_12px_rgba(59,130,246,0.7)]"
        style={{
          animation: `intro-bar ${total}ms linear forwards`,
          opacity: exiting ? 0 : 1,
          transition: 'opacity .3s',
        }}
      />
    </div>
  )
}

import { useEffect, useRef } from 'react'

/** Fondo negro con estrellas tenues. Se dibuja una sola vez (y al cambiar el tamaño). */
export default function Starfield() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current!
    const ctx = canvas.getContext('2d')!
    let t = 0

    const draw = () => {
      canvas.width = innerWidth
      canvas.height = innerHeight
      const n = Math.round((innerWidth * innerHeight) / 7000)
      for (let i = 0; i < n; i++) {
        const r = Math.random() * 1 + 0.25
        ctx.fillStyle = `rgba(255,255,255,${0.15 + Math.random() * 0.45})`
        ctx.beginPath()
        ctx.arc(Math.random() * innerWidth, Math.random() * innerHeight, r, 0, Math.PI * 2)
        ctx.fill()
      }
    }
    const onResize = () => {
      clearTimeout(t)
      t = window.setTimeout(draw, 200)
    }

    draw()
    addEventListener('resize', onResize)
    return () => {
      clearTimeout(t)
      removeEventListener('resize', onResize)
    }
  }, [])

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 -z-10" />
}

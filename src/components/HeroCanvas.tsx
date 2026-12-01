import { useEffect, useRef } from 'react'

// Fondo iridiscente de la portada con WebGL.
// Se dibuja a media resolución, a ~30 fps y se pausa cuando la portada no se ve
// o la pestaña está oculta, para no gastar batería ni CPU.

const vert = `
attribute vec2 p;
void main() { gl_Position = vec4(p, 0.0, 1.0); }
`

const frag = `
precision mediump float;
uniform vec2 res;
uniform float time;

void main() {
  vec2 uv = gl_FragCoord.xy / res;
  vec2 p = (uv - 0.5) * vec2(res.x / res.y, 1.0) * 2.2;
  float t = time * 0.06;

  // Deformación en capas: da el aspecto de tela líquida.
  for (float i = 1.0; i < 6.0; i++) {
    p.x += 0.55 / i * sin(i * 1.7 * p.y + t * 1.4 + 0.4 * i);
    p.y += 0.45 / i * cos(i * 1.3 * p.x + t * 1.1 + 0.6 * i);
  }

  float v = sin(p.x + p.y) * 0.5 + 0.5;
  float w = sin(p.x * 0.7 - p.y * 1.2 + t) * 0.5 + 0.5;

  // Paleta aguamarina: verde agua, turquesa, menta y un toque de azul.
  vec3 lav  = vec3(0.22, 0.62, 0.64);
  vec3 blue = vec3(0.16, 0.44, 0.56);
  vec3 cyan = vec3(0.46, 0.88, 0.80);
  vec3 vio  = vec3(0.60, 0.94, 0.86);
  vec3 col = mix(lav, blue, smoothstep(0.1, 0.9, v));
  col = mix(col, cyan, smoothstep(0.55, 1.0, w) * 0.7);
  col = mix(col, vio, smoothstep(0.75, 1.0, v * w) * 0.8);

  // Brillos finos tipo seda.
  float sheen = pow(abs(sin((v + w) * 3.1416)), 5.0);
  col += sheen * 0.13;
  col = mix(col, vec3(dot(col, vec3(0.333))), 0.12) * 1.04;

  // Oscurece hacia abajo para fundir con el negro de la página.
  col *= mix(0.25, 1.0, smoothstep(0.0, 0.55, uv.y));
  gl_FragColor = vec4(col, 1.0);
}
`

export default function HeroCanvas() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current!
    const gl = canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' })
    if (!gl) return

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!
      gl.shaderSource(s, src)
      gl.compileShader(s)
      return s
    }
    const prog = gl.createProgram()!
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, vert))
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, frag))
    gl.linkProgram(prog)
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return
    gl.useProgram(prog)

    const buf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const loc = gl.getAttribLocation(prog, 'p')
    gl.enableVertexAttribArray(loc)
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)
    const uRes = gl.getUniformLocation(prog, 'res')
    const uTime = gl.getUniformLocation(prog, 'time')

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const scale = 0.5
    const resize = () => {
      const w = Math.max(1, Math.round(canvas.clientWidth * scale))
      const h = Math.max(1, Math.round(canvas.clientHeight * scale))
      canvas.width = w
      canvas.height = h
      gl.viewport(0, 0, w, h)
      gl.uniform2f(uRes, w, h)
    }

    let visible = true
    let raf = 0
    let last = 0
    const start = performance.now() - 20000
    const draw = (now: number) => {
      raf = requestAnimationFrame(draw)
      if (!visible || document.hidden || now - last < 33) return
      last = now
      gl.uniform1f(uTime, (now - start) / 1000)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
      show()
    }

    let shown = false
    const show = () => {
      if (!shown) {
        shown = true
        canvas.style.opacity = '1'
      }
    }

    resize()
    if (reduce) {
      gl.uniform1f(uTime, 20)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
      show()
    } else {
      raf = requestAnimationFrame(draw)
    }

    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting))
    io.observe(canvas)
    // Cambiar el tamaño de un canvas WebGL lo borra (queda negro hasta el próximo
    // cuadro). Por eso solo se redimensiona si el tamaño cambió de verdad y se
    // vuelve a dibujar en el acto, sin esperar al siguiente cuadro.
    const ro = new ResizeObserver(() => {
      const w = Math.max(1, Math.round(canvas.clientWidth * scale))
      const h = Math.max(1, Math.round(canvas.clientHeight * scale))
      if (w === canvas.width && h === canvas.height) return
      resize()
      gl.uniform1f(uTime, reduce ? 20 : (performance.now() - start) / 1000)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    })
    ro.observe(canvas)

    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      ro.disconnect()
    }
  }, [])

  return (
    <>
      {/* Respaldo si el navegador no tiene WebGL */}
      <div className="absolute inset-0 bg-[linear-gradient(120deg,#2f8f93,#3aa59b_40%,#6fd6c4_70%,#2a7090)]" />
      <canvas ref={ref} className="absolute inset-0 h-full w-full opacity-0 transition-opacity duration-500" />
    </>
  )
}

import { useEffect, useRef, type ReactNode } from 'react'
import type { L } from '../content'
import { useLang } from '../i18n'

// Diagramas propios para los proyectos sin captura. No contienen datos reales.

const C = {
  node: '#121218',
  line: '#2c2c36',
  text: '#ececf1',
  sub: '#8a8a96',
  ai: '#a78bfa',
  cyan: '#67e8f9',
  ok: '#4ade80',
}

function Node({ x, y, w = 150, h = 64, title, sub, ai, icon }: { x: number; y: number; w?: number; h?: number; title: string; sub?: string; ai?: boolean; icon?: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={12} fill={ai ? '#1a1530' : C.node} stroke={ai ? C.ai : C.line} strokeWidth={1.4} />
      {icon && (
        <text x={x + 14} y={y + 26} fontSize="11" fontFamily="Geist Mono Variable, monospace" fill={ai ? C.ai : C.sub}>
          {icon}
        </text>
      )}
      <text x={x + 14} y={y + (icon ? 44 : 30)} fontSize="13.5" fontWeight={600} fill={C.text} fontFamily="Geist Variable, sans-serif">
        {title}
      </text>
      {sub && (
        <text x={x + 14} y={y + (icon ? 58 : 48)} fontSize="11" fill={C.sub} fontFamily="Geist Variable, sans-serif">
          {sub}
        </text>
      )}
    </g>
  )
}

function Pulse({ path, dur = 6, color = C.cyan, delay = 0 }: { path: string; dur?: number; color?: string; delay?: number }) {
  return (
    <circle r={4.5} fill={color} style={{ filter: `drop-shadow(0 0 6px ${color})` }}>
      <animateMotion dur={`${dur}s`} begin={`${delay}s`} repeatCount="indefinite" path={path} />
    </circle>
  )
}

function Frame({ children, label }: { children: ReactNode; label: string }) {
  const ref = useRef<SVGSVGElement>(null)
  // Las animaciones solo corren mientras el diagrama está en pantalla.
  useEffect(() => {
    const svg = ref.current
    if (!svg) return
    svg.pauseAnimations()
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        svg.unpauseAnimations()
        svg.classList.add('diagram-on')
      } else {
        svg.pauseAnimations()
        svg.classList.remove('diagram-on')
      }
    })
    io.observe(svg)
    return () => io.disconnect()
  }, [])
  return (
    <svg ref={ref} viewBox="0 0 640 400" role="img" aria-label={label} className="h-full w-full">
      <defs>
        <pattern id="dots" width="18" height="18" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="1" fill="#ffffff12" />
        </pattern>
      </defs>
      <rect width="640" height="400" fill="#08080b" />
      <rect width="640" height="400" fill="url(#dots)" />
      {children}
    </svg>
  )
}

const tx = (s: L, lang: 'es' | 'en') => s[lang]

export function AgentDiagram() {
  const { lang } = useLang()
  const path = 'M115 120 H525 V265 H115'
  return (
    <Frame label={tx({ es: 'Diagrama del agente de prospección', en: 'Prospecting agent diagram' }, lang)}>
      <path d={path} fill="none" stroke={C.line} strokeWidth={1.6} className="flow-dash" />
      <path d="M525 297 V350" fill="none" stroke={C.line} strokeWidth={1.4} strokeDasharray="3 5" />
      <Pulse path={path} dur={7} />
      <Pulse path={path} dur={7} delay={3.5} color={C.ai} />
      <Node x={40} y={88} title={tx({ es: 'Programado', en: 'Scheduled' }, lang)} sub="cron" icon="01" />
      <Node x={245} y={88} title="LinkedIn" sub="Apify" icon="02" />
      <Node x={450} y={88} title={tx({ es: 'Duplicados', en: 'Duplicates' }, lang)} sub="Google Sheets" icon="03" />
      <Node x={450} y={233} title={tx({ es: 'Agente 1', en: 'Agent 1' }, lang)} sub={tx({ es: 'clasifica intención', en: 'classifies intent' }, lang)} icon="04 · IA" ai />
      <Node x={245} y={233} title={tx({ es: 'Agente 2', en: 'Agent 2' }, lang)} sub={tx({ es: 'redacta el correo', en: 'drafts the email' }, lang)} icon="05 · IA" ai />
      <Node x={40} y={233} title={tx({ es: 'Registro', en: 'Record' }, lang)} sub="Google Sheets" icon="06" />
      <text x={513} y={366} textAnchor="end" fontSize="11" fill={C.sub} fontFamily="Geist Mono Variable, monospace">
        {tx({ es: 'baja intención → descartado', en: 'low intent → dropped' }, lang)}
      </text>
      <g fontFamily="Geist Mono Variable, monospace" fontSize="10.5" fill={C.ai}>
        <text x={258} y={318}>{tx({ es: '↻ modelos de respaldo', en: '↻ fallback models' }, lang)}</text>
      </g>
      <g fontFamily="Geist Variable, sans-serif">
        <text x={40} y={40} fontSize="12" fill={C.sub} fontFamily="Geist Mono Variable, monospace">
          n8n · OpenRouter
        </text>
        <text x={600} y={40} textAnchor="end" fontSize="20" fontWeight={700} fill={C.ok}>
          15–25
        </text>
        <text x={600} y={58} textAnchor="end" fontSize="11" fill={C.sub}>
          {tx({ es: 'leads por semana', en: 'leads per week' }, lang)}
        </text>
      </g>
    </Frame>
  )
}

export function PlatformDiagram() {
  const { lang } = useLang()
  const cx = 320
  const cy = 205
  const mods: L[] = [
    { es: 'Clientes', en: 'Clients' },
    { es: 'Proveedores', en: 'Suppliers' },
    { es: 'Ingresos', en: 'Revenue' },
    { es: 'Campañas', en: 'Campaigns' },
    { es: 'Pauta', en: 'Ad spend' },
    { es: 'Usuarios', en: 'Users' },
  ]
  const pos = mods.map((_, i) => {
    const a = (Math.PI * 2 * i) / mods.length - Math.PI / 2
    return { x: cx + Math.cos(a) * 205, y: cy + Math.sin(a) * 125 }
  })
  return (
    <Frame label={tx({ es: 'Diagrama de la plataforma interna', en: 'Internal platform diagram' }, lang)}>
      {pos.map((p, i) => (
        <g key={i}>
          <path d={`M${cx} ${cy} L${p.x} ${p.y}`} stroke={C.line} strokeWidth={1.4} className="flow-dash" />
          <Pulse path={`M${p.x} ${p.y} L${cx} ${cy}`} dur={2.8} delay={i * 0.45} color={i % 2 ? C.ai : C.cyan} />
        </g>
      ))}
      <rect x={cx - 92} y={cy - 40} width={184} height={80} rx={16} fill="#1a1530" stroke={C.ai} strokeWidth={1.6} />
      <text x={cx} y={cy - 8} textAnchor="middle" fontSize="15" fontWeight={700} fill={C.text} fontFamily="Geist Variable, sans-serif">
        {tx({ es: 'Plataforma', en: 'Platform' }, lang)}
      </text>
      <text x={cx} y={cy + 14} textAnchor="middle" fontSize="11" fill={C.sub} fontFamily="Geist Mono Variable, monospace">
        Flask · React · Firestore
      </text>
      {pos.map((p, i) => (
        <g key={'m' + i}>
          <rect x={p.x - 58} y={p.y - 19} width={116} height={38} rx={10} fill={C.node} stroke={C.line} strokeWidth={1.3} />
          <text x={p.x} y={p.y + 5} textAnchor="middle" fontSize="13" fontWeight={600} fill={C.text} fontFamily="Geist Variable, sans-serif">
            {tx(mods[i], lang)}
          </text>
        </g>
      ))}
      <g fontFamily="Geist Mono Variable, monospace" fontSize="11" fill={C.sub}>
        <text x={24} y={385}>{tx({ es: 'acceso con Google', en: 'Google sign-in' }, lang)}</text>
        <text x={616} y={385} textAnchor="end">Docker → Cloud Run</text>
        <text x={24} y={30}>{tx({ es: 'reemplazó las hojas de Excel', en: 'replaced the Excel files' }, lang)}</text>
      </g>
    </Frame>
  )
}

export function FunnelDiagram() {
  const { lang } = useLang()
  const steps: [L, L][] = [
    [{ es: 'Publicación', en: 'Post' }, { es: 'comenta la palabra', en: 'comment keyword' }],
    [{ es: 'Mensaje', en: 'Message' }, { es: 'LeadShark envía el enlace', en: 'LeadShark sends link' }],
    [{ es: 'Landing', en: 'Landing' }, { es: 'WordPress + formulario', en: 'WordPress + form' }],
    [{ es: 'Correo', en: 'Email' }, { es: 'recibe el recurso', en: 'gets the resource' }],
  ]
  const xs = [24, 178, 332, 486]
  const widths = [130, 130, 130, 130]
  const heights = [150, 128, 106, 84]
  const path = 'M89 200 H551'
  return (
    <Frame label={tx({ es: 'Diagrama del embudo de captación', en: 'Lead funnel diagram' }, lang)}>
      <path d={path} stroke={C.line} strokeWidth={1.6} className="flow-dash" />
      <Pulse path={path} dur={4} />
      <Pulse path={path} dur={4} delay={1.3} color={C.ai} />
      <Pulse path={path} dur={4} delay={2.6} />
      {steps.map(([a, b], i) => (
        <g key={i}>
          <rect x={xs[i]} y={200 - heights[i] / 2} width={widths[i]} height={heights[i]} rx={14} fill={i === 3 ? '#0f1f15' : C.node} stroke={i === 3 ? C.ok : C.line} strokeWidth={1.4} />
          <text x={xs[i] + 14} y={200 - heights[i] / 2 + 24} fontSize="11" fill={C.sub} fontFamily="Geist Mono Variable, monospace">
            0{i + 1}
          </text>
          <text x={xs[i] + 14} y={204} fontSize="14" fontWeight={600} fill={C.text} fontFamily="Geist Variable, sans-serif">
            {tx(a, lang)}
          </text>
          <text x={xs[i] + 14} y={222} fontSize="10.5" fill={C.sub} fontFamily="Geist Variable, sans-serif">
            {tx(b, lang)}
          </text>
        </g>
      ))}
      <text x={616} y={355} textAnchor="end" fontSize="26" fontWeight={700} fill={C.ok} fontFamily="Geist Variable, sans-serif">
        +200
      </text>
      <text x={616} y={375} textAnchor="end" fontSize="11" fill={C.sub} fontFamily="Geist Variable, sans-serif">
        {tx({ es: 'registros', en: 'sign-ups' }, lang)}
      </text>
      <text x={24} y={40} fontSize="12" fill={C.sub} fontFamily="Geist Mono Variable, monospace">
        LinkedIn → LeadShark → WordPress
      </text>
    </Frame>
  )
}

export function EmailDiagram() {
  const { lang } = useLang()
  const targets = Array.from({ length: 14 }, (_, i) => ({ x: 430 + (i % 2) * 60 + (i % 3) * 18, y: 70 + i * 20 }))
  return (
    <Frame label={tx({ es: 'Diagrama de las campañas de correo', en: 'Email campaigns diagram' }, lang)}>
      {targets.map((p, i) => (
        <g key={i}>
          <path d={`M210 200 C320 200 330 ${p.y} ${p.x} ${p.y}`} fill="none" stroke={C.line} strokeWidth={1} />
          <circle cx={p.x} cy={p.y} r={4} fill="#1e1e26" stroke={C.line} />
          <Pulse path={`M210 200 C320 200 330 ${p.y} ${p.x} ${p.y}`} dur={2.6} delay={(i * 0.37) % 2.6} color={i % 3 === 0 ? C.ai : C.cyan} />
        </g>
      ))}
      <rect x={40} y={150} width={170} height={100} rx={16} fill="#1a1530" stroke={C.ai} strokeWidth={1.5} />
      <text x={56} y={178} fontSize="11" fill={C.ai} fontFamily="Geist Mono Variable, monospace">
        {tx({ es: 'campaña', en: 'campaign' }, lang)}
      </text>
      <text x={56} y={204} fontSize="15" fontWeight={700} fill={C.text} fontFamily="Geist Variable, sans-serif">
        Figma → HTML
      </text>
      <text x={56} y={226} fontSize="11" fill={C.sub} fontFamily="Geist Variable, sans-serif">
        Sendy · Brevo · Connectif
      </text>
      <g fontFamily="Geist Variable, sans-serif">
        <text x={40} y={60} fontSize="26" fontWeight={700} fill={C.text}>
          10–30
        </text>
        <text x={40} y={80} fontSize="11" fill={C.sub}>
          {tx({ es: 'campañas', en: 'campaigns' }, lang)}
        </text>
        <text x={40} y={330} fontSize="26" fontWeight={700} fill={C.ok}>
          5.000–50.000
        </text>
        <text x={40} y={350} fontSize="11" fill={C.sub}>
          {tx({ es: 'contactos por base · México y Colombia', en: 'contacts per list · Mexico & Colombia' }, lang)}
        </text>
      </g>
    </Frame>
  )
}

export function Diagram({ id }: { id: 'agent' | 'platform' | 'funnel' | 'email' }) {
  if (id === 'agent') return <AgentDiagram />
  if (id === 'platform') return <PlatformDiagram />
  if (id === 'funnel') return <FunnelDiagram />
  return <EmailDiagram />
}

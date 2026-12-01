import { useEffect, useRef, type ReactNode } from 'react'
import type { L } from '../content'
import { useLang } from '../i18n'

// Diagramas propios para los proyectos sin captura. No contienen datos reales.
// Cada uno se lee de arriba abajo: qué hace (titular), los pasos numerados con
// una línea de explicación, qué se descarta y el resultado.

const C = {
  node: '#121218',
  line: '#2c2c36',
  text: '#ececf1',
  sub: '#9a9aa6',
  ai: '#a78bfa',
  cyan: '#67e8f9',
  ok: '#4ade80',
}
const SANS = 'Geist Variable, sans-serif'
const MONO = 'Geist Mono Variable, monospace'

type Variant = 'ai' | 'out' | undefined

function Step({ x, y, w, h, n, title, lines, tag, variant }: { x: number; y: number; w: number; h: number; n: number; title: string; lines: string[]; tag?: string; variant?: Variant }) {
  const stroke = variant === 'ai' ? C.ai : variant === 'out' ? C.ok : C.line
  const fill = variant === 'ai' ? '#1a1530' : variant === 'out' ? '#0f1f15' : C.node
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={12} fill={fill} stroke={stroke} strokeWidth={1.4} />
      <circle cx={x + 22} cy={y + 22} r={11} fill="#08080b" stroke={stroke} strokeWidth={1.2} />
      <text x={x + 22} y={y + 26} textAnchor="middle" fontSize="11" fontFamily={MONO} fill={variant ? stroke : C.cyan}>
        {n}
      </text>
      <text x={x + 14} y={y + 58} fontSize="14.5" fontWeight={650} fill={C.text} fontFamily={SANS}>
        {title}
      </text>
      {lines.map((l, i) => (
        <text key={i} x={x + 14} y={y + 78 + i * 15} fontSize="11.5" fill={C.sub} fontFamily={SANS}>
          {l}
        </text>
      ))}
      {tag && (
        <g>
          <rect x={x + 12} y={y + h - 30} width={tag.length * 6.4 + 16} height={19} rx={9.5} fill="#ffffff08" stroke={C.line} />
          <text x={x + 20} y={y + h - 17} fontSize="10.5" fontFamily={MONO} fill={variant === 'ai' ? C.ai : C.sub}>
            {tag}
          </text>
        </g>
      )}
    </g>
  )
}

function Pill({ x, y, text, color = C.sub, dashed }: { x: number; y: number; text: string; color?: string; dashed?: boolean }) {
  const w = text.length * 6.75 + 22
  return (
    <g>
      <rect x={x} y={y} width={w} height={24} rx={12} fill="#08080b" stroke={color} strokeOpacity={0.55} strokeDasharray={dashed ? '4 4' : undefined} />
      <text x={x + 11} y={y + 16} fontSize="11" fontFamily={MONO} fill={color}>
        {text}
      </text>
    </g>
  )
}

function Headline({ title, sub }: { title: string; sub: string }) {
  return (
    <g>
      <text x={24} y={40} fontSize="17" fontWeight={700} fill={C.text} fontFamily={SANS}>
        {title}
      </text>
      <text x={24} y={62} fontSize="11.5" fill={C.sub} fontFamily={MONO}>
        {sub}
      </text>
    </g>
  )
}

function Result({ value, label, x = 616, y = 372 }: { value: string; label: string; x?: number; y?: number }) {
  return (
    <g fontFamily={SANS}>
      <text x={x} y={y - 18} textAnchor="end" fontSize="24" fontWeight={700} fill={C.ok}>
        {value}
      </text>
      <text x={x} y={y} textAnchor="end" fontSize="11.5" fill={C.sub}>
        {label}
      </text>
    </g>
  )
}

function Pulse({ path, dur = 6, color = C.cyan, delay = 0 }: { path: string; dur?: number; color?: string; delay?: number }) {
  return (
    <circle r={4} fill={color} style={{ filter: `drop-shadow(0 0 6px ${color})` }}>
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
          <circle cx="1" cy="1" r="1" fill="#ffffff10" />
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
  const T = (es: string, en: string) => (lang === 'es' ? es : en)
  const w = 104
  const xs = [24, 146, 268, 390, 512]
  const y = 92
  const h = 150
  const path = `M${xs[0] + w / 2} ${y + h / 2} H${xs[4] + w / 2}`
  return (
    <Frame label={T('Diagrama del agente de prospección', 'Prospecting agent diagram')}>
      <Headline
        title={T('Encuentra clientes en LinkedIn y les deja escrito el primer correo.', 'Finds clients on LinkedIn and writes them the first email.')}
        sub={T('Flujo automático · se ejecuta solo, en un horario fijo', 'Automated workflow · runs on its own, on a fixed schedule')}
      />
      <path d={path} stroke={C.line} strokeWidth={1.6} className="flow-dash" />
      <Pulse path={path} dur={6} />
      <Pulse path={path} dur={6} delay={3} color={C.ai} />
      <Step x={xs[0]} y={y} w={w} h={h} n={1} title={T('Busca', 'Search')} lines={T('publicaciones|en LinkedIn', 'posts on|LinkedIn').split('|')} tag="Apify" />
      <Step x={xs[1]} y={y} w={w} h={h} n={2} title={T('Filtra', 'Filter')} lines={T('descarta a|los ya vistos', 'drops people|already seen').split('|')} tag="Sheets" />
      <Step x={xs[2]} y={y} w={w} h={h} n={3} title={T('Clasifica', 'Classify')} lines={T('¿tiene interés|real?', 'real|interest?').split('|')} tag={T('IA', 'AI')} variant="ai" />
      <Step x={xs[3]} y={y} w={w} h={h} n={4} title={T('Redacta', 'Write')} lines={T('un correo|personalizado', 'a personal|email').split('|')} tag={T('IA', 'AI')} variant="ai" />
      <Step x={xs[4]} y={y} w={w} h={h} n={5} title={T('Guarda', 'Save')} lines={T('el lead con su|correo listo', 'lead + email|ready to send').split('|')} tag="Sheets" variant="out" />
      {/* Rama de descarte desde el clasificador */}
      <path d={`M${xs[2] + w / 2} ${y + h} V${y + h + 22}`} stroke={C.sub} strokeOpacity={0.5} strokeDasharray="3 4" />
      <Pill x={xs[2] - 6} y={y + h + 22} text={T('no → se descarta', 'no → dropped')} dashed />
      <text x={xs[3] - 9} y={y + h / 2 - 6} textAnchor="middle" fontSize="10.5" fontFamily={MONO} fill={C.ai}>
        {T('sí', 'yes')}
      </text>
      <Pill x={xs[2] - 6} y={y + h + 60} text={T('↻ si un modelo de IA falla, prueba con otro', '↻ if an AI model fails, it tries another')} color={C.ai} />
      <Result value="15–25" label={T('leads por semana', 'leads per week')} />
    </Frame>
  )
}

export function PlatformDiagram() {
  const { lang } = useLang()
  const T = (es: string, en: string) => (lang === 'es' ? es : en)
  const mods: L[] = [
    { es: 'Clientes', en: 'Clients' },
    { es: 'Dominios', en: 'Domains' },
    { es: 'Proveedores', en: 'Suppliers' },
    { es: 'Ingresos', en: 'Revenue' },
    { es: 'Facturación', en: 'Billing' },
    { es: 'Campañas', en: 'Campaigns' },
    { es: 'Pauta', en: 'Ad spend' },
    { es: 'Usuarios', en: 'Users' },
  ]
  const px = 170
  const py = 88
  const pw = 300
  const ph = 244
  const left = 'M142 210 H170'
  const right = 'M470 210 H496'
  return (
    <Frame label={T('Diagrama de la plataforma interna', 'Internal platform diagram')}>
      <Headline
        title={T('Toda la operación de la empresa en una sola aplicación.', 'All of the company’s operations in a single app.')}
        sub={T('Antes: varias hojas de Excel, una por área', 'Before: several Excel files, one per area')}
      />
      <path d={left} stroke={C.line} strokeWidth={1.6} className="flow-dash" />
      <path d={right} stroke={C.line} strokeWidth={1.6} className="flow-dash" />
      <Pulse path={left} dur={1.6} />
      <Pulse path={right} dur={1.6} color={C.ai} />
      <Step x={24} y={140} w={118} h={140} n={1} title={T('Equipo', 'Team')} lines={T('entra con su|cuenta de Google', 'signs in with|Google').split('|')} />
      <rect x={px} y={py} width={pw} height={ph} rx={14} fill="#1a1530" stroke={C.ai} strokeWidth={1.4} />
      <circle cx={px + 22} cy={py + 22} r={11} fill="#08080b" stroke={C.ai} strokeWidth={1.2} />
      <text x={px + 22} y={py + 26} textAnchor="middle" fontSize="11" fontFamily={MONO} fill={C.ai}>
        2
      </text>
      <text x={px + 42} y={py + 27} fontSize="14.5" fontWeight={650} fill={C.text} fontFamily={SANS}>
        {T('Plataforma · 8 módulos', 'Platform · 8 modules')}
      </text>
      {mods.map((m, i) => {
        const x = px + 14 + (i % 2) * 140
        const y = py + 46 + Math.floor(i / 2) * 47
        return (
          <g key={i}>
            <rect x={x} y={y} width={132} height={38} rx={9} fill={C.node} stroke={C.line} />
            <text x={x + 14} y={y + 24} fontSize="13" fontWeight={600} fill={C.text} fontFamily={SANS}>
              {tx(m, lang)}
            </text>
          </g>
        )
      })}
      <Step x={496} y={140} w={120} h={140} n={3} title={T('Datos', 'Data')} lines={T('un solo lugar|para todo', 'one place|for everything').split('|')} tag="Firestore" variant="out" />
      <text x={24} y={372} fontSize="11.5" fill={C.sub} fontFamily={MONO}>
        {T('Corre en Google Cloud Run · solo entran correos autorizados', 'Runs on Google Cloud Run · authorised emails only')}
      </text>
    </Frame>
  )
}

export function FunnelDiagram() {
  const { lang } = useLang()
  const T = (es: string, en: string) => (lang === 'es' ? es : en)
  const xs = [24, 176, 328, 480]
  const w = 136
  const hs = [172, 156, 140, 124]
  const cy = 200
  const path = `M${xs[0] + w / 2} ${cy} H${xs[3] + w / 2}`
  const steps: { title: string; lines: string[]; tag?: string; variant?: Variant }[] = [
    { title: T('Publicación', 'Post'), lines: T('pide comentar|una palabra clave', 'asks people to|comment a keyword').split('|'), tag: 'LinkedIn' },
    { title: T('Respuesta', 'Reply'), lines: T('envía el enlace|a quien comenta', 'sends the link|to commenters').split('|'), tag: 'LeadShark' },
    { title: 'Landing', lines: T('la persona deja|sus datos', 'people leave|their details').split('|'), tag: 'WordPress' },
    { title: T('Correo', 'Email'), lines: T('recibe el recurso|y queda en la base', 'gets the resource|and joins the list').split('|'), variant: 'out' },
  ]
  return (
    <Frame label={T('Diagrama del embudo de captación', 'Lead funnel diagram')}>
      <Headline
        title={T('Convierte comentarios de LinkedIn en contactos registrados.', 'Turns LinkedIn comments into registered contacts.')}
        sub={T('Del comentario al correo, sin trabajo manual', 'From comment to email, with no manual work')}
      />
      <path d={path} stroke={C.line} strokeWidth={1.6} className="flow-dash" />
      <Pulse path={path} dur={4} />
      <Pulse path={path} dur={4} delay={2} color={C.ai} />
      {steps.map((s, i) => (
        <Step key={i} x={xs[i]} y={cy - hs[i] / 2 + 8} w={w} h={hs[i]} n={i + 1} title={s.title} lines={s.lines} tag={s.tag} variant={s.variant} />
      ))}
      <Result value="+200" label={T('registros', 'sign-ups')} />
    </Frame>
  )
}

export function EmailDiagram() {
  const { lang } = useLang()
  const T = (es: string, en: string) => (lang === 'es' ? es : en)
  const targets = Array.from({ length: 12 }, (_, i) => ({ x: 530 + (i % 3) * 28, y: 112 + Math.floor(i / 3) * 44 + (i % 3) * 10 }))
  const chain = 'M83 210 H386'
  return (
    <Frame label={T('Diagrama de las campañas de correo', 'Email campaigns diagram')}>
      <Headline
        title={T('Campañas de correo para bases de miles de contactos.', 'Email campaigns for lists of thousands of contacts.')}
        sub={T('Clientes en México y Colombia', 'Clients in Mexico and Colombia')}
      />
      <path d={chain} stroke={C.line} strokeWidth={1.6} className="flow-dash" />
      <Pulse path={chain} dur={3.5} />
      {targets.map((p, i) => {
        const d = `M470 210 C500 210 500 ${p.y} ${p.x} ${p.y}`
        return (
          <g key={i}>
            <path d={d} fill="none" stroke={C.line} strokeWidth={1} />
            <rect x={p.x - 7} y={p.y - 5} width={14} height={10} rx={2} fill="#1e1e26" stroke={C.line} />
            <Pulse path={d} dur={2.4} delay={(i * 0.31) % 2.4} color={i % 3 === 0 ? C.ai : C.cyan} />
          </g>
        )
      })}
      <Step x={24} y={134} w={118} h={152} n={1} title={T('Diseño', 'Design')} lines={T('del correo y|su plantilla', 'the email and|its template').split('|')} tag="Figma" />
      <Step x={160} y={134} w={124} h={152} n={2} title={T('Maquetación', 'Build')} lines={T('HTML que se ve|bien en Gmail,|Outlook y celular', 'HTML that looks|right in Gmail,|Outlook, phones').split('|')} tag="HTML" />
      <Step x={302} y={134} w={168} h={152} n={3} title={T('Envío', 'Send')} lines={T('desde la plataforma|de cada cliente', 'from each client’s|own platform').split('|')} tag="Sendy/Brevo/Connectif" variant="out" />
      <text x={565} y={310} textAnchor="middle" fontSize="11.5" fill={C.sub} fontFamily={SANS}>
        {T('5.000–50.000', '5,000–50,000')}
      </text>
      <text x={565} y={326} textAnchor="middle" fontSize="11.5" fill={C.sub} fontFamily={SANS}>
        {T('contactos por base', 'contacts per list')}
      </text>
      <Result value="10–30" label={T('campañas enviadas', 'campaigns sent')} x={180} />
    </Frame>
  )
}

export function Diagram({ id }: { id: 'agent' | 'platform' | 'funnel' | 'email' }) {
  if (id === 'agent') return <AgentDiagram />
  if (id === 'platform') return <PlatformDiagram />
  if (id === 'funnel') return <FunnelDiagram />
  return <EmailDiagram />
}

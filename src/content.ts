// Todos los textos del sitio, en español (es) e inglés (en).
// Para cambiar un texto, edítalo aquí: los componentes no tienen texto propio.

export type L = { es: string; en: string }
export type Lang = keyof L

export const site = {
  name: 'Camilo Morales',
  email: 'camilesmora@gmail.com',
  github: 'https://github.com/cam-morales',
  linkedin: 'https://www.linkedin.com/in/andresmorales-/',
  timezone: 'America/Bogota',
  // Ruta del retrato en pixel art dentro de /public. Vacío = no se muestra.
  portrait: 'img/tux.png',
}

export const ui = {
  nav: {
    experience: { es: 'Experiencia', en: 'Experience' },
    projects: { es: 'Proyectos', en: 'Projects' },
    stack: { es: 'Stack', en: 'Stack' },
    about: { es: 'Sobre mí', en: 'About' },
    contact: { es: 'Contacto', en: 'Contact' },
  },
  hero: {
    eyebrow: { es: 'Bogotá, Colombia', en: 'Bogotá, Colombia' },
    hello: { es: 'Hola, soy', en: "Hi, I'm" },
    role: { es: 'Desarrollador Full Stack.', en: 'Full Stack Developer.' },
    line: {
      es: 'Desarrollo aplicaciones web y automatizaciones con IA: backends en Python, interfaces en React y flujos en n8n que reemplazan trabajo manual.',
      en: 'I build web applications and AI automations: Python backends, React interfaces and n8n workflows that replace manual work.',
    },
    cta: { es: 'Ver proyectos', en: 'View projects' },
  },
  sections: {
    experience: [{ es: 'Dónde', en: 'Where' }, { es: 'he trabajado.', en: "I've worked." }],
    projects: [{ es: 'Proyectos', en: 'Selected' }, { es: 'seleccionados.', en: 'projects.' }],
    private: [{ es: 'Trabajo', en: 'Private' }, { es: 'privado.', en: 'work.' }],
    more: [{ es: 'Más', en: 'More' }, { es: 'trabajo.', en: 'work.' }],
    stack: [{ es: 'Herramientas', en: 'Tools' }, { es: 'y tecnologías.', en: '& technologies.' }],
    about: [{ es: 'Quién', en: 'Who' }, { es: 'soy.', en: 'I am.' }],
  },
  privateNote: {
    es: 'Proyectos internos o de clientes. Las imágenes son diagramas propios, sin datos reales; cada uno tiene una ficha con cómo funciona y cómo se desplegó.',
    en: "Internal or client projects. The images are my own diagrams, with no real data; each one has a write-up on how it works and how it was deployed.",
  },
  labels: {
    viewSite: { es: 'Ver sitio', en: 'Visit site' },
    repo: { es: 'Repositorio', en: 'Repository' },
    readCase: { es: 'Ver ficha', en: 'Read write-up' },
    privateAccess: { es: 'Acceso privado', en: 'Private access' },
    clientWork: { es: 'Para un cliente', en: 'Client work' },
    sampleData: { es: 'Datos de ejemplo', en: 'Sample data' },
    back: { es: 'Volver a proyectos', en: 'Back to projects' },
    next: { es: 'Siguiente proyecto', en: 'Next project' },
    role: { es: 'Mi rol', en: 'My role' },
    period: { es: 'Periodo', en: 'Period' },
    access: { es: 'Acceso', en: 'Access' },
    stack: { es: 'Tecnologías', en: 'Tech' },
    result: { es: 'Resultado', en: 'Outcome' },
    copy: { es: 'Copiar', en: 'Copy' },
    copied: { es: 'Copiado', en: 'Copied' },
    sendEmail: { es: 'Enviar correo', en: 'Send email' },
    backToTop: { es: 'Volver arriba', en: 'Back to top' },
    localTime: { es: 'Hora en Bogotá', en: 'Time in Bogotá' },
    usedIn: { es: 'Dónde lo usé', en: 'Where I used it' },
    area: { es: 'Área', en: 'Area' },
    daily: { es: 'En el día a día', en: 'Day to day' },
    tech: { es: 'Tecnología', en: 'Technology' },
    how: { es: 'Cómo funciona', en: 'How it works' },
    before: { es: 'Antes', en: 'Before' },
    after: { es: 'Ahora', en: 'Now' },
    decisions: { es: 'Por qué está hecho así', en: 'Why it’s built this way' },
    runsOn: { es: 'Dónde corre', en: 'Runs on' },
  },
  about: {
    text: {
      es: 'Soy Camilo, desarrollador de software en Bogotá. Trabajo sobre todo en backend con Python y en automatización con n8n, y uso Claude Code como parte de mi forma de desarrollar. Busco empleo o proyectos freelance, en remoto o híbrido.',
      en: "I'm Camilo, a software developer based in Bogotá. I mostly work on Python backends and n8n automation, and Claude Code is part of how I build software. I'm looking for a job or freelance projects, remote or hybrid.",
    },
    details: { es: 'Datos', en: 'Details' },
    rows: [
      { k: { es: 'Ubicación', en: 'Based in' }, v: { es: 'Bogotá, Colombia', en: 'Bogotá, Colombia' } },
      { k: { es: 'Idiomas', en: 'Languages' }, v: { es: 'Español nativo · Inglés intermedio', en: 'Spanish (native) · English (intermediate)' } },
      { k: { es: 'Modalidad', en: 'Work mode' }, v: { es: 'Remoto o híbrido', en: 'Remote or hybrid' } },
      { k: { es: 'Busco', en: 'Looking for' }, v: { es: 'Empleo y proyectos freelance', en: 'Full-time roles and freelance projects' } },
    ],
    education: { es: 'Formación', en: 'Education' },
    portraitAlt: { es: 'Tux, la mascota de Linux, en pixel art', en: 'Tux, the Linux mascot, in pixel art' },
  },
  contact: {
    title: { es: 'Escríbeme.', en: 'Get in touch.' },
    text: {
      es: 'Estoy en Bogotá, Colombia (UTC-5). Respondo sobre oportunidades de empleo y proyectos freelance.',
      en: "I'm in Bogotá, Colombia (UTC-5). I reply to job opportunities and freelance projects.",
    },
  },
  stackIntro: {
    es: 'Estas son las tecnologías y herramientas que he usado en proyectos reales, ordenadas por área.',
    en: "These are the technologies and tools I've used in real projects, grouped by area.",
  },
  footer: {
    role: { es: 'Desarrollador Full Stack · Bogotá, Colombia', en: 'Full Stack Developer · Bogotá, Colombia' },
    elsewhere: { es: 'En otros sitios', en: 'Elsewhere' },
  },
}

export const experience = [
  {
    company: 'WeAreDataLab',
    place: { es: 'Remoto', en: 'Remote' },
    roles: [
      {
        title: { es: 'Desarrollador de Software · Contratista independiente', en: 'Software Developer · Independent contractor' },
        period: { es: 'oct. 2026 – nov. 2026', en: 'Oct 2026 – Nov 2026' },
      },
      {
        title: { es: 'Desarrollador de Software · Prácticas (etapa productiva SENA)', en: 'Software Developer · Internship (SENA)' },
        period: { es: 'abr. 2026 – sept. 2026', en: 'Apr 2026 – Sep 2026' },
      },
    ],
    paragraphs: [
      {
        es: 'Agencia de desarrollo de software y marketing digital. Ahí hice mi etapa productiva del SENA como desarrollador, combinando desarrollo backend, automatización con IA y soporte web a clientes, y luego continué como contratista independiente.',
        en: 'A software development and digital marketing agency. I did my SENA internship there as a developer, combining backend development, AI automation and web support for clients, and then stayed on as an independent contractor.',
      },
      {
        es: 'Desarrollé de forma individual dapsite.com.co, un sitio bilingüe con panel de administración en FastAPI y React. Participé en el portal de postulación de locales de Grupo ACO desde la toma de requerimientos, y construí con el equipo la plataforma interna que reemplazó las hojas de Excel de la empresa.',
        en: 'I built dapsite.com.co on my own, a bilingual site with an admin panel in FastAPI and React. I worked on Grupo ACO’s commercial property portal from requirements gathering onwards, and built, with the team, the internal platform that replaced the company’s Excel spreadsheets.',
      },
      {
        es: 'Automaticé la prospección de clientes con un agente en n8n que clasifica los leads por intención y redacta el primer contacto con IA: entre 15 y 25 leads por semana. También me encargué de landings en WordPress, campañas de email marketing y solicitudes de clientes.',
        en: 'I automated client prospecting with an n8n agent that sorts leads by intent and drafts the first message with AI: 15 to 25 leads a week. I also handled WordPress landing pages, email marketing campaigns and client requests.',
      },
    ],
    tags: ['Python', 'FastAPI', 'React', 'TypeScript', 'MySQL', 'n8n', 'WordPress'],
  },
]

export type Visual =
  | { kind: 'browser'; domain: string; src: string; alt: L }
  | { kind: 'phones'; srcs: string[]; alt: L }
  | { kind: 'diagram'; id: 'agent' | 'platform' | 'funnel' | 'email' }

export type Project = {
  slug: string
  title: L
  lang: string
  summary: L
  tags: string[]
  visual: Visual
  links?: { label: keyof typeof ui.labels; href: string }[]
  badge?: keyof typeof ui.labels
  caseStudy?: CaseStudy
}

export type CaseStudy = {
  eyebrow: L
  period: L
  access: L
  runsOn: L
  pitch: L
  metrics: { value: string; label: L }[]
  before: L
  after: L
  decisions: { t: L; d: L }[]
}

export const projects: Project[] = [
  {
    slug: 'dapsite',
    title: { es: 'dapsite.com.co', en: 'dapsite.com.co' },
    lang: 'FastAPI · React',
    summary: {
      es: 'Sitio bilingüe de un servicio de mantenimiento web, con panel de administración propio. Lo desarrollé de forma individual, asistido con Claude Code. El backend en FastAPI genera el sitio en español e inglés, agenda llamadas en Google Calendar, recibe solicitudes de informes y envía los correos de acceso y notificaciones con Amazon SES. El panel en React usa inicio de sesión por enlace enviado al correo.',
      en: 'A bilingual website for a web maintenance service, with its own admin panel. I built it on my own, assisted by Claude Code. The FastAPI backend generates the site in Spanish and English, books calls in Google Calendar, takes report requests and sends sign-in and notification emails through Amazon SES. The React panel uses magic-link sign-in.',
    },
    tags: ['Python', 'FastAPI', 'SQLAlchemy', 'React', 'TypeScript', 'Amazon SES', 'Google Calendar API'],
    visual: {
      kind: 'browser',
      domain: 'dapsite.com.co',
      src: 'img/dapsite.webp',
      alt: { es: 'Página de inicio de dapsite.com.co', en: 'dapsite.com.co home page' },
    },
    links: [{ label: 'viewSite', href: 'https://dapsite.com.co' }],
  },
  {
    slug: 'aco',
    title: { es: 'Portal de postulación de locales · Grupo ACO', en: 'Commercial property portal · Grupo ACO' },
    lang: 'FastAPI · React',
    summary: {
      es: "Portal donde propietarios postulan locales comerciales a las marcas de Grupo ACO (El Corral, Mimo's, Leños & Carbón, Papa John's) y el equipo de expansión los evalúa. Incluye flujo de revisión y aprobación, roles para propietarios, directores y administradores, mapa de locales, indicadores, reportes en PDF y Excel, y notificaciones por correo. Participé desde la toma de requerimientos hasta el desarrollo.",
      en: "A portal where property owners submit commercial spaces to Grupo ACO’s brands (El Corral, Mimo's, Leños & Carbón, Papa John's) and the expansion team reviews them. It includes a review and approval flow, roles for owners, directors and admins, a map of locations, KPIs, PDF and Excel reports, and email notifications. I worked on it from requirements gathering through development.",
    },
    tags: ['Python', 'FastAPI', 'SQLAlchemy', 'MySQL', 'React', 'TypeScript'],
    visual: {
      kind: 'browser',
      domain: 'letengoellocal.elcorral.com',
      src: 'img/aco.webp',
      alt: { es: 'Página de inicio del portal de locales de Grupo ACO', en: 'Grupo ACO property portal home page' },
    },
    links: [{ label: 'viewSite', href: 'https://letengoellocal.elcorral.com' }],
  },
  {
    slug: 'finanzasapp',
    title: { es: 'FinanzasApp', en: 'FinanzasApp' },
    lang: 'Kotlin',
    summary: {
      es: 'App Android de finanzas personales que funciona sin servidor ni cuenta de usuario: los datos se guardan cifrados en el teléfono. Registra ingresos y gastos, controla presupuestos por categoría con alertas, sigue metas de ahorro, recuerda pagos programados e importa extractos en CSV, Excel y PDF sin duplicar movimientos. Tiene bloqueo con huella y un chat con modelos de IA gratuitos para consultar las propias finanzas.',
      en: 'A personal finance Android app that works with no server and no user account: data is stored encrypted on the phone. It tracks income and expenses, manages per-category budgets with alerts, follows savings goals, reminds you of scheduled payments and imports CSV, Excel and PDF statements without duplicating transactions. It has fingerprint lock and a chat with free AI models to ask about your own finances.',
    },
    tags: ['Kotlin', 'Jetpack Compose', 'Room', 'SQLCipher', 'WorkManager'],
    visual: {
      kind: 'phones',
      srcs: ['img/finanzas-inicio.webp', 'img/finanzas-movimientos.webp', 'img/finanzas-presupuestos.webp'],
      alt: { es: 'Pantallas de FinanzasApp con datos de ejemplo', en: 'FinanzasApp screens with sample data' },
    },
    links: [{ label: 'repo', href: 'https://github.com/cam-morales/FinanzasApp' }],
    badge: 'sampleData',
  },
]

export const privateProjects: Project[] = [
  {
    slug: 'agente-prospeccion',
    title: { es: 'Agente de prospección de leads', en: 'Lead prospecting agent' },
    lang: 'n8n',
    summary: {
      es: 'Flujo programado que busca publicaciones en LinkedIn con Apify, descarta los leads ya registrados y usa dos agentes de IA: uno clasifica la intención de cada lead y el otro redacta un correo personalizado para los de alta intención. Si un modelo falla, el flujo usa otro de respaldo. Resultado: entre 15 y 25 leads por semana sin búsqueda manual.',
      en: 'A scheduled workflow that finds LinkedIn posts with Apify, drops leads already on record and uses two AI agents: one classifies each lead’s intent and the other drafts a personalised email for high-intent leads. If a model fails, the workflow falls back to another one. Outcome: 15 to 25 leads a week with no manual searching.',
    },
    tags: ['n8n', 'Apify', 'OpenRouter', 'Google Sheets'],
    visual: { kind: 'diagram', id: 'agent' },
    badge: 'privateAccess',
    caseStudy: {
      eyebrow: { es: 'Automatización con IA', en: 'AI automation' },
      period: { es: '2026 · WeAreDataLab', en: '2026 · WeAreDataLab' },
      access: { es: 'Privado de la empresa', en: 'Company-internal' },
      runsOn: { es: 'n8n de la empresa', en: 'The company’s n8n' },
      pitch: {
        es: 'Un flujo que busca posibles clientes en LinkedIn, decide con IA quiénes tienen interés real y les deja escrito el primer correo.',
        en: 'A workflow that finds potential clients on LinkedIn, uses AI to decide who shows real interest and leaves the first email written for them.',
      },
      metrics: [
        { value: '15–25', label: { es: 'leads por semana', en: 'leads per week' } },
        { value: '0', label: { es: 'búsquedas manuales', en: 'manual searches' } },
      ],
      before: {
        es: 'Alguien revisaba publicaciones una por una, decidía quién podía necesitar los servicios de la empresa y escribía cada mensaje a mano. Tomaba tiempo cada semana y el resultado dependía de quién lo hiciera.',
        en: 'Someone went through posts one by one, decided who might need the company’s services and wrote every message by hand. It took time every week and the result depended on who did it.',
      },
      after: {
        es: 'El flujo corre solo en un horario fijo. Descarta a quien ya se había visto, deja pasar solo a quien muestra interés y guarda cada lead con su correo listo para enviar.',
        en: 'The workflow runs on its own on a fixed schedule. It skips anyone already seen, lets through only people who show interest and saves each lead with its email ready to send.',
      },
      decisions: [
        { t: { es: 'Dos agentes de IA, no uno', en: 'Two AI agents, not one' }, d: { es: 'Uno solo clasifica y el otro solo redacta. Así no se escriben correos para quien no califica.', en: 'One only classifies and the other only writes, so no emails get written for people who don’t qualify.' } },
        { t: { es: 'Respuesta en formato fijo', en: 'A fixed answer format' }, d: { es: 'El clasificador responde siempre con la misma estructura, y el filtro la lee sin ambigüedad.', en: 'The classifier always answers with the same structure, so the filter reads it without ambiguity.' } },
        { t: { es: 'Modelos de respaldo', en: 'Fallback models' }, d: { es: 'Los modelos se llaman por OpenRouter: si uno falla, se reintenta con otro y la ejecución no se pierde.', en: 'Models are called through OpenRouter: if one fails, another is tried and the run isn’t lost.' } },
        { t: { es: 'La hoja es la memoria', en: 'The sheet is the memory' }, d: { es: 'La misma hoja de Google Sheets es el registro del equipo y la lista de lo ya visto, sin una base de datos aparte.', en: 'The same Google Sheet is the team’s record and the list of what’s been seen, with no separate database.' } },
      ],
    },
  },
  {
    slug: 'plataforma-interna',
    title: { es: 'Plataforma interna de gestión', en: 'Internal management platform' },
    lang: 'Flask · React',
    summary: {
      es: 'Plataforma que reemplazó las hojas de Excel de la empresa y centralizó clientes y dominios, proveedores, ingresos por línea de negocio, campañas con documentos de soporte, pauta, servicios y usuarios con roles. El acceso es con cuenta de Google. La desarrollé con el equipo.',
      en: 'A platform that replaced the company’s Excel spreadsheets and brought together clients and domains, suppliers, revenue by business line, campaigns with supporting documents, ad spend, services and users with roles. Sign-in is with a Google account. I built it with the team.',
    },
    tags: ['Python', 'Flask', 'React', 'Vite', 'Firebase', 'Docker', 'Cloud Run'],
    visual: { kind: 'diagram', id: 'platform' },
    badge: 'privateAccess',
    caseStudy: {
      eyebrow: { es: 'Aplicación web interna', en: 'Internal web app' },
      period: { es: '2026 · WeAreDataLab', en: '2026 · WeAreDataLab' },
      access: { es: 'Privado de la empresa', en: 'Company-internal' },
      runsOn: { es: 'Google Cloud Run', en: 'Google Cloud Run' },
      pitch: {
        es: 'La aplicación que reemplazó las hojas de Excel de la empresa: clientes, servicios, ingresos, campañas y pauta en un solo lugar, con acceso por Google.',
        en: 'The app that replaced the company’s Excel files: clients, services, revenue, campaigns and ad spend in one place, with Google sign-in.',
      },
      metrics: [
        { value: '1', label: { es: 'sistema en lugar de varias hojas', en: 'system instead of several spreadsheets' } },
        { value: '8', label: { es: 'módulos', en: 'modules' } },
      ],
      before: {
        es: 'Cada área tenía su propia hoja de Excel, los datos se repetían y no era claro cuál estaba al día. Para saber qué páginas tenía un cliente, qué servicios se le prestaban o cómo iba su facturación había que cruzar varios archivos.',
        en: 'Each area had its own Excel file, data was duplicated and it wasn’t clear which one was current. Knowing a client’s sites, the services they received or their billing status meant cross-checking several files.',
      },
      after: {
        es: 'Cada cliente tiene una hoja de vida con sus páginas, los servicios de cada una y su hosting. Los ingresos se registran por línea de negocio y por empresa, y de ahí sale el estado de facturación de los planes de mantenimiento. Los ingresos anteriores se migraron desde el libro histórico.',
        en: 'Each client has a profile with their sites, the services on each one and their hosting. Revenue is recorded by business line and by company, and it drives the billing status of maintenance plans. Past revenue was migrated from the historical ledger.',
      },
      decisions: [
        { t: { es: 'Un solo servicio', en: 'A single service' }, d: { es: 'El backend en Flask también sirve la interfaz en React: una sola cosa que desplegar y un solo dominio.', en: 'The Flask backend also serves the React interface: one thing to deploy and one domain.' } },
        { t: { es: 'Login con Google, pero no abierto', en: 'Google sign-in, but not open' }, d: { es: 'Entrar con Google no basta: el correo tiene que estar registrado como usuario de la plataforma.', en: 'Signing in with Google isn’t enough: the email must be registered as a platform user.' } },
        { t: { es: 'Sin servidor de base de datos', en: 'No database server' }, d: { es: 'Firestore y Firebase Auth: nada que administrar ni actualizar del lado de la base de datos.', en: 'Firestore and Firebase Auth: nothing to manage or patch on the database side.' } },
        { t: { es: 'Desarrollo sin tocar datos reales', en: 'Development without real data' }, d: { es: 'En local se trabaja contra el emulador de Firebase en Docker, con una copia de los datos cuando hace falta.', en: 'Local work runs against the Firebase emulator in Docker, with a copy of the data when needed.' } },
      ],
    },
  },
  {
    slug: 'embudo-captacion',
    title: { es: 'Embudo de captación con recurso gratuito', en: 'Lead magnet funnel' },
    lang: 'LeadShark · WordPress',
    summary: {
      es: 'Embudo que convierte los comentarios de una publicación en contactos registrados. Quien comentaba una palabra clave recibía automáticamente el enlace a una landing en WordPress, construida según el manual de marca del cliente; al dejar sus datos, recibía el recurso por correo. Resultado: más de 200 registros.',
      en: 'A funnel that turns comments on a post into registered contacts. Anyone who commented a keyword automatically got a link to a WordPress landing page built to the client’s brand guidelines; after signing up, they received the resource by email. Outcome: over 200 sign-ups.',
    },
    tags: ['LeadShark', 'WordPress'],
    visual: { kind: 'diagram', id: 'funnel' },
    badge: 'clientWork',
    caseStudy: {
      eyebrow: { es: 'Automatización de marketing', en: 'Marketing automation' },
      period: { es: '2026 · WeAreDataLab', en: '2026 · WeAreDataLab' },
      access: { es: 'Proyecto de un cliente', en: 'Client project' },
      runsOn: { es: 'Sitio WordPress del cliente', en: 'The client’s WordPress site' },
      pitch: {
        es: 'Un embudo que convierte los comentarios de una publicación de LinkedIn en contactos registrados, sin trabajo manual.',
        en: 'A funnel that turns comments on a LinkedIn post into registered contacts, with no manual work.',
      },
      metrics: [{ value: '+200', label: { es: 'registros', en: 'sign-ups' } }],
      before: {
        es: 'El cliente publicaba recursos gratuitos y recibía muchos comentarios, pero esa interacción no se convertía en contactos a los que pudiera volver a escribir.',
        en: 'The client posted free resources and got plenty of comments, but that engagement never turned into contacts they could write to again.',
      },
      after: {
        es: 'Quien comenta la palabra clave recibe automáticamente el enlace a una landing con la marca del cliente; al dejar sus datos, le llega el recurso por correo y queda en la base de contactos.',
        en: 'Anyone who comments the keyword automatically gets a link to a landing page in the client’s branding; after leaving their details, they get the resource by email and join the contact list.',
      },
      decisions: [
        { t: { es: 'Una palabra clave como entrada', en: 'A keyword as the entry point' }, d: { es: 'Comentar es lo más fácil que alguien puede hacer en LinkedIn, y la palabra separa a los interesados del resto.', en: 'Commenting is the easiest thing to do on LinkedIn, and the keyword separates interested people from the rest.' } },
        { t: { es: 'Landing en el sitio del cliente', en: 'Landing page on the client’s site' }, d: { es: 'Los registros quedan en su dominio y con su identidad visual, no en una herramienta externa.', en: 'Sign-ups happen on their own domain and visual identity, not on an external tool.' } },
      ],
    },
  },
  {
    slug: 'email-marketing',
    title: { es: 'Campañas de email marketing', en: 'Email marketing campaigns' },
    lang: 'Sendy · Brevo · Connectif',
    summary: {
      es: 'Automatizaciones de correos informativos para bases de clientes en México y Colombia, de 5.000 a 50.000 contactos. Entre 10 y 30 campañas, enviadas con Sendy, Brevo y Connectif según el cliente.',
      en: 'Informational email automations for client audiences in Mexico and Colombia, from 5,000 to 50,000 contacts. Between 10 and 30 campaigns, sent with Sendy, Brevo and Connectif depending on the client.',
    },
    tags: ['Sendy', 'Brevo', 'Connectif', 'HTML email', 'Figma'],
    visual: { kind: 'diagram', id: 'email' },
    badge: 'clientWork',
    caseStudy: {
      eyebrow: { es: 'Email marketing', en: 'Email marketing' },
      period: { es: '2026 · WeAreDataLab', en: '2026 · WeAreDataLab' },
      access: { es: 'Proyectos de clientes', en: 'Client projects' },
      runsOn: { es: 'Sendy, Brevo o Connectif', en: 'Sendy, Brevo or Connectif' },
      pitch: {
        es: 'Campañas de correo para clientes en México y Colombia, de principio a fin: diseño, maquetación y envío a bases de 5.000 a 50.000 contactos.',
        en: 'Email campaigns for clients in Mexico and Colombia, end to end: design, build and sending to lists of 5,000 to 50,000 contacts.',
      },
      metrics: [
        { value: '10–30', label: { es: 'campañas', en: 'campaigns' } },
        { value: '50.000', label: { es: 'contactos en la base más grande', en: 'contacts in the largest list' } },
      ],
      before: {
        es: 'Cada cliente necesitaba enviar correos de forma constante, desde su propia plataforma, y cada correo tenía que verse bien en Gmail, Outlook y el celular.',
        en: 'Each client needed to send emails regularly from their own platform, and every email had to look right in Gmail, Outlook and on phones.',
      },
      after: {
        es: 'Me encargaba de cada campaña completa: el diseño, la maquetación en HTML y la configuración del envío o la automatización en la plataforma de cada cliente.',
        en: 'I handled each campaign in full: the design, the HTML build and setting up the send or automation on each client’s platform.',
      },
      decisions: [
        { t: { es: 'HTML pensado para correo', en: 'HTML built for email' }, d: { es: 'Maquetación con tablas y estilos en línea, que es lo que respetan los clientes de correo.', en: 'Layout with tables and inline styles, which is what email clients respect.' } },
        { t: { es: 'Cada cliente en su plataforma', en: 'Each client on their own platform' }, d: { es: 'Trabajaba en la herramienta que ya usaba cada cliente.', en: 'I worked in whatever tool each client already used.' } },
      ],
    },
  },
]

export const moreWork: { title: L; body: L }[] = [
  {
    title: { es: 'Landings en WordPress', en: 'WordPress landing pages' },
    body: { es: 'Más de 10, según el manual de marca de cada cliente.', en: 'Over 10, each built to the client’s brand guidelines.' },
  },
  {
    title: { es: 'QA de contenidos', en: 'Content QA' },
    body: { es: 'Revisión de más de 120 URLs para marcas internacionales de bebidas.', en: 'Review of over 120 URLs for international beverage brands.' },
  },
  {
    title: { es: 'Soporte a clientes', en: 'Client support' },
    body: { es: 'Solicitudes en Asana, cotizaciones y gestión de dominios y hosting.', en: 'Requests in Asana, quotes, and domain and hosting management.' },
  },
]

// Tecnologías y herramientas que he usado en proyectos reales, por categoría.
export const stackGroups: { title: L; note?: L; items: string[] }[] = [
  {
    title: { es: 'Lenguajes', en: 'Languages' },
    note: { es: 'Con los que escribo el código.', en: 'What I write code in.' },
    items: ['Python', 'TypeScript', 'JavaScript', 'Kotlin'],
  },
  {
    title: { es: 'Backend y datos', en: 'Backend & data' },
    note: { es: 'APIs, modelos y bases de datos.', en: 'APIs, models and databases.' },
    items: ['FastAPI', 'Flask', 'SQLAlchemy', 'Alembic', 'MySQL', 'SQLite', 'Firebase'],
  },
  {
    title: { es: 'Frontend', en: 'Frontend' },
    note: { es: 'Interfaces web y paneles.', en: 'Web interfaces and dashboards.' },
    items: ['React', 'Vite', 'Tailwind CSS', 'TanStack', 'shadcn/ui', 'Axios'],
  },
  {
    title: { es: 'Mobile', en: 'Mobile' },
    note: { es: 'Apps nativas para Android.', en: 'Native Android apps.' },
    items: ['Jetpack Compose', 'Room'],
  },
  {
    title: { es: 'Integraciones y despliegue', en: 'Integrations & deployment' },
    note: { es: 'Servicios externos y contenedores.', en: 'External services and containers.' },
    items: ['Amazon SES', 'Google Calendar API', 'Docker', 'Google Cloud Run'],
  },
  {
    title: { es: 'Automatización e IA', en: 'Automation & AI' },
    note: { es: 'Flujos y agentes.', en: 'Workflows and agents.' },
    items: ['n8n', 'Apify', 'OpenRouter', 'Google Sheets'],
  },
  {
    title: { es: 'Marketing y analítica', en: 'Marketing & analytics' },
    note: { es: 'Correos, landings y medición.', en: 'Emails, landing pages and tracking.' },
    items: ['Google Analytics', 'Search Console', 'Sendy', 'Brevo', 'Connectif'],
  },
  {
    title: { es: 'Herramientas', en: 'Tools' },
    items: ['Git', 'GitHub', 'Bruno', 'Claude Code', 'OpenCode', 'Figma', 'WordPress'],
  },
]

export const education: { title: L; org: string; meta: L }[] = [
  {
    title: { es: 'Técnico en Programación de Software', en: 'Software Programming Technician' },
    org: 'SENA',
    meta: { es: '2025 – 2026 · Título obtenido', en: '2025 – 2026 · Degree awarded' },
  },
  {
    title: { es: 'Manejo de herramientas Microsoft Office 2016: Excel', en: 'Microsoft Office 2016 tools: Excel' },
    org: 'SENA',
    meta: { es: 'mar. 2025 · 40 horas', en: 'Mar 2025 · 40 hours' },
  },
]

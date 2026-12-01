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
    summary: { es: 'En resumen', en: 'At a glance' },
    problem: { es: 'El problema', en: 'The problem' },
    solution: { es: 'La solución', en: 'The solution' },
    decisions: { es: 'Decisiones técnicas', en: 'Technical decisions' },
    contribution: { es: 'Mi aporte', en: 'My contribution' },
    results: { es: 'Resultados', en: 'Results' },
    techUse: { es: 'Tecnologías y para qué', en: 'Tech and what for' },
    why: { es: 'Por qué', en: 'Why' },
    onThisPage: { es: 'En esta ficha', en: 'On this page' },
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
  role: L
  period: L
  access: L
  tldr: { problem: L; solution: L; result: L }
  problem: L[]
  solution: L[]
  flow: { title: L; items: { t: L; d: L; tool?: string }[] }
  decisions: { t: L; d: L }[]
  deploy: { title: L; items: L[] }
  contribution: L[]
  result: { value: string; label: L }[]
  stack: { name: string; use: L }[]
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
      eyebrow: { es: 'Automatización con IA · n8n', en: 'AI automation · n8n' },
      role: { es: 'Diseño y construcción del flujo', en: 'Designed and built the workflow' },
      period: { es: '2026 · WeAreDataLab', en: '2026 · WeAreDataLab' },
      access: { es: 'Privado de la empresa', en: 'Company-internal' },
      tldr: {
        problem: { es: 'Buscar clientes en LinkedIn y escribirles era un trabajo manual de cada semana.', en: 'Finding clients on LinkedIn and writing to them was manual work every week.' },
        solution: { es: 'Un flujo en n8n que busca, filtra y clasifica leads con IA y deja listo el primer correo.', en: 'An n8n workflow that finds, filters and classifies leads with AI and leaves the first email ready.' },
        result: { es: 'Entre 15 y 25 leads por semana, sin búsquedas manuales.', en: '15 to 25 leads a week, with no manual searching.' },
      },
      problem: [
        {
          es: 'Buscar clientes en LinkedIn era un trabajo manual: revisar publicaciones una por una, decidir quién podía necesitar los servicios de la empresa y escribir a mano el primer mensaje. Tomaba tiempo cada semana y el resultado dependía de quién lo hiciera.',
          en: 'Finding clients on LinkedIn was manual work: going through posts one by one, deciding who might need the company’s services and writing the first message by hand. It took time every week and the result depended on who did it.',
        },
        {
          es: 'La automatización tenía que cumplir tres cosas: no volver a procesar a alguien ya visto, quedarse solo con quien de verdad mostraba interés y no detenerse si un modelo de IA fallaba.',
          en: 'The automation had to do three things: never process someone already seen, keep only people who actually showed interest, and keep going if an AI model failed.',
        },
      ],
      solution: [
        {
          es: 'Diseñé un flujo programado en n8n que hace el recorrido completo sin intervención: busca publicaciones, limpia y descarta lo repetido, usa un primer agente de IA para decidir si el autor tiene intención real y un segundo agente para redactar el correo solo a quienes pasan ese filtro.',
          en: 'I designed a scheduled n8n workflow that runs the whole journey on its own: it finds posts, cleans up and drops repeats, uses a first AI agent to decide whether the author shows real intent, and a second agent to write the email only for those who pass that filter.',
        },
        {
          es: 'Todo queda en una hoja de Google Sheets que sirve a la vez de registro para el equipo y de memoria para el propio flujo.',
          en: 'Everything ends up in a Google Sheet that works both as the team’s record and as the workflow’s own memory.',
        },
      ],
      flow: {
        title: { es: 'Cómo funciona', en: 'How it works' },
        items: [
          { t: { es: 'Se ejecuta solo', en: 'Runs on its own' }, d: { es: 'Un disparador programado inicia el flujo en un horario fijo.', en: 'A scheduled trigger starts the workflow at a fixed time.' }, tool: 'n8n' },
          { t: { es: 'Busca en LinkedIn', en: 'Searches LinkedIn' }, d: { es: 'Un actor de Apify extrae las publicaciones de las búsquedas definidas.', en: 'An Apify actor scrapes posts for the configured searches.' }, tool: 'Apify' },
          { t: { es: 'Limpia y descarta repetidos', en: 'Cleans up and drops repeats' }, d: { es: 'Normaliza las URLs para poder compararlas y descarta las publicaciones y los leads que ya están en la hoja.', en: 'Normalises URLs so they can be compared and drops posts and leads already in the sheet.' }, tool: 'Google Sheets' },
          { t: { es: 'Agente 1: clasifica la intención', en: 'Agent 1: classifies intent' }, d: { es: 'Un modelo de lenguaje evalúa cada lead y responde en un formato fijo. Solo los de alta intención siguen.', en: 'A language model scores each lead and answers in a fixed format. Only high-intent leads move on.' }, tool: 'OpenRouter' },
          { t: { es: 'Agente 2: redacta el correo', en: 'Agent 2: writes the email' }, d: { es: 'Escribe un primer contacto personalizado con los datos de la publicación y la intención detectada.', en: 'Writes a personalised first message using the post and the detected intent.' }, tool: 'OpenRouter' },
          { t: { es: 'Registra el lead', en: 'Records the lead' }, d: { es: 'Guarda o actualiza el lead en la hoja con su correo listo para enviar.', en: 'Saves or updates the lead in the sheet with its email ready to send.' }, tool: 'Google Sheets' },
        ],
      },
      decisions: [
        { t: { es: 'Dos agentes en lugar de uno', en: 'Two agents instead of one' }, d: { es: 'Clasificar y redactar son tareas distintas. Separarlas evita escribir correos para leads que no califican.', en: 'Classifying and writing are different tasks. Splitting them avoids writing emails for leads that don’t qualify.' } },
        { t: { es: 'Respuesta en formato fijo', en: 'Fixed answer format' }, d: { es: 'El agente de intención responde siempre con la misma estructura, así el filtro la lee sin ambigüedad.', en: 'The intent agent always answers with the same structure, so the filter reads it without ambiguity.' } },
        { t: { es: 'Modelos a través de OpenRouter', en: 'Models through OpenRouter' }, d: { es: 'Permite cambiar de modelo sin reescribir el flujo.', en: 'Lets the model be swapped without rewriting the workflow.' } },
        { t: { es: 'Cadena de modelos de respaldo', en: 'Fallback model chain' }, d: { es: 'Si el modelo principal falla, la rama de error reintenta con otro y la ejecución no se pierde.', en: 'If the main model fails, the error branch retries with another and the run isn’t lost.' } },
        { t: { es: 'Google Sheets como memoria', en: 'Google Sheets as memory' }, d: { es: 'La misma hoja es el registro del equipo y la lista de lo ya visto, sin montar una base de datos aparte.', en: 'The same sheet is the team’s record and the list of what’s been seen, with no separate database.' } },
      ],
      deploy: {
        title: { es: 'Despliegue', en: 'Deployment' },
        items: [
          { es: 'Corre en la instancia de n8n autoalojada de la empresa.', en: 'Runs on the company’s self-hosted n8n instance.' },
          { es: 'Se ejecuta en un horario fijo, sin que nadie tenga que iniciarlo.', en: 'It runs on a fixed schedule, with nobody needing to start it.' },
        ],
      },
      contribution: [
        { es: 'Diseñé el flujo completo y lo construí en n8n.', en: 'Designed the whole workflow and built it in n8n.' },
        { es: 'Escribí las instrucciones de los dos agentes y el formato de respuesta del clasificador.', en: 'Wrote the instructions for both agents and the classifier’s answer format.' },
        { es: 'Configuré la búsqueda en Apify, el registro en Google Sheets y la cadena de respaldo.', en: 'Set up the Apify search, the Google Sheets record and the fallback chain.' },
      ],
      result: [
        { value: '15–25', label: { es: 'leads por semana', en: 'leads per week' } },
        { value: '2', label: { es: 'agentes de IA', en: 'AI agents' } },
        { value: '0', label: { es: 'búsquedas manuales', en: 'manual searches' } },
      ],
      stack: [
        { name: 'n8n', use: { es: 'Orquesta el flujo y su programación', en: 'Orchestrates the workflow and its schedule' } },
        { name: 'Apify', use: { es: 'Extrae las publicaciones de LinkedIn', en: 'Scrapes the LinkedIn posts' } },
        { name: 'OpenRouter', use: { es: 'Da acceso a los modelos de los dos agentes', en: 'Gives access to both agents’ models' } },
        { name: 'Google Sheets', use: { es: 'Registro de leads y memoria de repetidos', en: 'Lead record and memory of repeats' } },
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
      role: { es: 'Desarrollo con el equipo, backend y frontend', en: 'Built with the team, backend and frontend' },
      period: { es: '2026 · WeAreDataLab', en: '2026 · WeAreDataLab' },
      access: { es: 'Privado de la empresa', en: 'Company-internal' },
      tldr: {
        problem: { es: 'La operación vivía en varias hojas de Excel, cada área con su versión.', en: 'Operations lived in several Excel files, each area with its own version.' },
        solution: { es: 'Una aplicación web con clientes, servicios, ingresos, campañas y pauta en un solo lugar.', en: 'A web app with clients, services, revenue, campaigns and ad spend in one place.' },
        result: { es: 'Un solo sistema, con acceso por Google, en lugar de hojas sueltas.', en: 'One system, with Google sign-in, instead of scattered spreadsheets.' },
      },
      problem: [
        {
          es: 'La información de clientes, proveedores, ingresos y campañas vivía en varias hojas de Excel. Cada área tenía su versión, los datos se repetían y era difícil saber cuál estaba al día.',
          en: 'Client, supplier, revenue and campaign data lived in several Excel files. Each area had its own version, data was duplicated and it was hard to know which one was current.',
        },
        {
          es: 'Tampoco había una vista por cliente: para saber qué páginas tenía, qué servicios se le prestaban y en qué estado estaba su facturación había que cruzar varios archivos.',
          en: 'There was no per-client view either: knowing which sites a client had, which services they received and where their billing stood meant cross-checking several files.',
        },
      ],
      solution: [
        {
          es: 'Construimos una aplicación web que centraliza la operación. Cada cliente tiene una hoja de vida con sus páginas, los servicios de cada una (quién la administra, proveedor, vencimiento y notas) y el hosting que la sirve. Los ingresos se registran por línea de negocio y por empresa, y de ellos sale el estado de facturación de los planes de mantenimiento.',
          en: 'We built a web app that centralises operations. Each client has a profile with their sites, the services on each one (who manages it, supplier, expiry and notes) and the hosting behind it. Revenue is recorded by business line and by company, and it drives the billing status of maintenance plans.',
        },
        {
          es: 'Los ingresos anteriores no se perdieron: se migraron desde el libro histórico en CSV.',
          en: 'Past revenue wasn’t lost: it was migrated from the historical ledger in CSV.',
        },
      ],
      flow: {
        title: { es: 'Módulos', en: 'Modules' },
        items: [
          { t: { es: 'Hoja de vida del cliente', en: 'Client profile' }, d: { es: 'Sus páginas, los servicios de cada una y el hosting, en una sola vista.', en: 'Their sites, the services on each one and the hosting, in a single view.' } },
          { t: { es: 'Dominios', en: 'Domains' }, d: { es: 'Registro de dominios por cliente.', en: 'Domain records per client.' } },
          { t: { es: 'Proveedores', en: 'Suppliers' }, d: { es: 'Proveedores con sus servicios y gastos asociados.', en: 'Suppliers with their related services and costs.' } },
          { t: { es: 'Ingresos', en: 'Revenue' }, d: { es: 'Por línea de negocio y por empresa, con sus líneas de presupuesto.', en: 'By business line and by company, with budget lines.' } },
          { t: { es: 'Facturación de mantenimiento', en: 'Maintenance billing' }, d: { es: 'Estado de cada página según su plan y si cada periodo está facturado o pagado.', en: 'Each site’s status according to its plan, and whether each period is billed or paid.' } },
          { t: { es: 'Campañas', en: 'Campaigns' }, d: { es: 'Campañas con sus documentos de soporte adjuntos.', en: 'Campaigns with their supporting documents attached.' } },
          { t: { es: 'Pauta', en: 'Ad spend' }, d: { es: 'Tablero con desglose semanal y por cliente.', en: 'Dashboard with a weekly and per-client breakdown.' } },
          { t: { es: 'Usuarios y acceso', en: 'Users and access' }, d: { es: 'Inicio de sesión con Google y permisos según el rol.', en: 'Google sign-in and role-based permissions.' } },
        ],
      },
      decisions: [
        { t: { es: 'Flask sirve también el frontend', en: 'Flask also serves the frontend' }, d: { es: 'El build de React se integra en Flask: un solo servicio que desplegar y un solo dominio.', en: 'The React build is bundled into Flask: one service to deploy and one domain.' } },
        { t: { es: 'Firestore y Firebase Auth', en: 'Firestore and Firebase Auth' }, d: { es: 'Inicio de sesión con Google y una base de datos sin servidor que administrar.', en: 'Google sign-in and a database with no server to manage.' } },
        { t: { es: 'Solo correos autorizados', en: 'Authorised emails only' }, d: { es: 'Entrar con Google no basta: el correo tiene que estar registrado como usuario de la plataforma.', en: 'Signing in with Google isn’t enough: the email must be registered as a platform user.' } },
        { t: { es: 'Emulador de Firebase para desarrollar', en: 'Firebase emulator for development' }, d: { es: 'En local se trabaja contra el emulador en Docker, sin tocar datos reales; un script copia datos de producción al emulador cuando hace falta.', en: 'Local work runs against the emulator in Docker, never touching real data; a script copies production data into it when needed.' } },
      ],
      deploy: {
        title: { es: 'Despliegue', en: 'Deployment' },
        items: [
          { es: 'Un script compila el frontend y deja el resultado dentro de Flask.', en: 'A script builds the frontend and places the output inside Flask.' },
          { es: 'La aplicación se empaqueta como imagen Docker y se publica en Artifact Registry.', en: 'The app is packaged as a Docker image and pushed to Artifact Registry.' },
          { es: 'Se despliega en Google Cloud Run; cada versión nueva se publica con su propia etiqueta de imagen.', en: 'It’s deployed to Google Cloud Run; each new version ships with its own image tag.' },
          { es: 'El backend usa Python 3.12 con dependencias gestionadas con uv.', en: 'The backend runs Python 3.12 with dependencies managed by uv.' },
        ],
      },
      contribution: [
        { es: 'Desarrollo de backend (API en Flask) y frontend (React) junto al equipo.', en: 'Backend (Flask API) and frontend (React) development with the team.' },
      ],
      result: [
        { value: '1', label: { es: 'sistema en lugar de varias hojas de Excel', en: 'system instead of several spreadsheets' } },
        { value: '8', label: { es: 'módulos de operación', en: 'operations modules' } },
      ],
      stack: [
        { name: 'Python · Flask', use: { es: 'API REST y servidor de la aplicación', en: 'REST API and app server' } },
        { name: 'React · Vite', use: { es: 'Interfaz de la plataforma', en: 'Platform interface' } },
        { name: 'Firestore', use: { es: 'Base de datos', en: 'Database' } },
        { name: 'Firebase Auth', use: { es: 'Inicio de sesión con Google', en: 'Google sign-in' } },
        { name: 'Docker', use: { es: 'Imagen de despliegue y emulador local', en: 'Deployment image and local emulator' } },
        { name: 'Google Cloud Run', use: { es: 'Donde corre en producción', en: 'Where it runs in production' } },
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
      role: { es: 'Configuración del embudo y construcción de la landing', en: 'Set up the funnel and built the landing page' },
      period: { es: '2026 · WeAreDataLab', en: '2026 · WeAreDataLab' },
      access: { es: 'Proyecto de un cliente', en: 'Client project' },
      tldr: {
        problem: { es: 'Las publicaciones del cliente tenían muchos comentarios, pero no generaban contactos.', en: 'The client’s posts got plenty of comments but no contacts.' },
        solution: { es: 'Comentar una palabra clave lleva a una landing donde la persona se registra y recibe el recurso.', en: 'Commenting a keyword leads to a landing page where people sign up and get the resource.' },
        result: { es: 'Más de 200 registros, sin trabajo manual.', en: 'Over 200 sign-ups, with no manual work.' },
      },
      problem: [
        {
          es: 'El cliente publicaba recursos gratuitos en LinkedIn y recibía muchos comentarios, pero esa interacción no se convertía en contactos que pudiera volver a contactar.',
          en: 'The client posted free resources on LinkedIn and got plenty of comments, but that engagement never turned into contacts they could reach again.',
        },
      ],
      solution: [
        {
          es: 'Armé un embudo de punta a punta: la publicación pide comentar una palabra clave, LeadShark responde automáticamente con el enlace a la landing, y la landing pide los datos a cambio del recurso. Así cada comentario interesado termina como un contacto en la base del cliente.',
          en: 'I set up an end-to-end funnel: the post asks people to comment a keyword, LeadShark automatically replies with the landing page link, and the landing page asks for details in exchange for the resource. Every interested comment ends up as a contact in the client’s list.',
        },
      ],
      flow: {
        title: { es: 'Cómo funciona', en: 'How it works' },
        items: [
          { t: { es: 'Publicación', en: 'Post' }, d: { es: 'El cliente ofrece un recurso gratuito y pide comentar una palabra clave.', en: 'The client offers a free resource and asks people to comment a keyword.' }, tool: 'LinkedIn' },
          { t: { es: 'Respuesta automática', en: 'Automatic reply' }, d: { es: 'LeadShark detecta los comentarios con la palabra clave y envía el enlace a la landing.', en: 'LeadShark detects comments with the keyword and sends the landing page link.' }, tool: 'LeadShark' },
          { t: { es: 'Landing', en: 'Landing page' }, d: { es: 'Página en WordPress hecha según el manual de marca del cliente, con un formulario de registro.', en: 'A WordPress page built to the client’s brand guidelines, with a sign-up form.' }, tool: 'WordPress' },
          { t: { es: 'Entrega', en: 'Delivery' }, d: { es: 'Al registrarse, la persona recibe el recurso por correo y queda en la base de contactos.', en: 'After signing up, the person gets the resource by email and joins the contact list.' } },
        ],
      },
      decisions: [
        { t: { es: 'Una palabra clave como entrada', en: 'A keyword as the entry point' }, d: { es: 'Comentar es lo más fácil que puede hacer alguien en LinkedIn, y la palabra clave separa a los interesados del resto.', en: 'Commenting is the easiest thing to do on LinkedIn, and the keyword separates interested people from the rest.' } },
        { t: { es: 'Landing en el sitio del cliente', en: 'Landing page on the client’s site' }, d: { es: 'Los registros quedan en el dominio y con la identidad visual del cliente, no en una herramienta externa.', en: 'Sign-ups happen on the client’s own domain and visual identity, not on an external tool.' } },
      ],
      deploy: {
        title: { es: 'Puesta en marcha', en: 'Launch' },
        items: [
          { es: 'La landing se publicó en el sitio WordPress del cliente, respetando su identidad visual.', en: 'The landing page was published on the client’s WordPress site, following their visual identity.' },
          { es: 'Todo el recorrido, del comentario al correo, funciona sin intervención manual.', en: 'The whole journey, from comment to email, runs without manual work.' },
        ],
      },
      contribution: [
        { es: 'Configuré la respuesta automática en LeadShark.', en: 'Set up the automatic reply in LeadShark.' },
        { es: 'Construí la landing en WordPress según el manual de marca del cliente.', en: 'Built the WordPress landing page to the client’s brand guidelines.' },
      ],
      result: [{ value: '+200', label: { es: 'registros', en: 'sign-ups' } }],
      stack: [
        { name: 'LeadShark', use: { es: 'Detecta los comentarios y envía el enlace', en: 'Detects comments and sends the link' } },
        { name: 'WordPress', use: { es: 'Landing y formulario de registro', en: 'Landing page and sign-up form' } },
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
      role: { es: 'Diseño, maquetación y envío de campañas', en: 'Campaign design, build and sending' },
      period: { es: '2026 · WeAreDataLab', en: '2026 · WeAreDataLab' },
      access: { es: 'Proyectos de clientes', en: 'Client projects' },
      tldr: {
        problem: { es: 'Varios clientes necesitaban enviar correos de forma constante, cada uno en su plataforma.', en: 'Several clients needed to send emails regularly, each on their own platform.' },
        solution: { es: 'Diseño, maquetación y envío de cada campaña, adaptado a la herramienta de cada cliente.', en: 'Design, build and sending of each campaign, adapted to each client’s tool.' },
        result: { es: 'Entre 10 y 30 campañas, a bases de hasta 50.000 contactos.', en: '10 to 30 campaigns, to lists of up to 50,000 contacts.' },
      },
      problem: [
        {
          es: 'Clientes con bases de contactos grandes en México y Colombia necesitaban enviar correos informativos de forma constante, cada uno en su propia plataforma.',
          en: 'Clients with large contact lists in Mexico and Colombia needed to send informational emails regularly, each one on their own platform.',
        },
        {
          es: 'Un correo tiene que verse bien en Gmail, Outlook y el celular, y cada plataforma tiene su forma de armar envíos y automatizaciones.',
          en: 'An email has to look right in Gmail, Outlook and on a phone, and each platform has its own way of building sends and automations.',
        },
      ],
      solution: [
        {
          es: 'Me encargué de cada campaña de principio a fin: el diseño, la maquetación en HTML y la configuración del envío o la automatización en la plataforma de cada cliente.',
          en: 'I handled each campaign end to end: the design, the HTML build and setting up the send or automation on each client’s platform.',
        },
      ],
      flow: {
        title: { es: 'Cómo lo hacía', en: 'How I did it' },
        items: [
          { t: { es: 'Diseño', en: 'Design' }, d: { es: 'Diseño de correos y plantillas.', en: 'Email and template design.' }, tool: 'Figma' },
          { t: { es: 'Maquetación', en: 'Build' }, d: { es: 'Correos en HTML compatibles con los principales clientes de correo.', en: 'HTML emails that render in the main email clients.' }, tool: 'HTML' },
          { t: { es: 'Automatización', en: 'Automation' }, d: { es: 'Configuración de los envíos y automatizaciones en la plataforma del cliente.', en: 'Setting up sends and automations on the client’s platform.' }, tool: 'Sendy · Brevo · Connectif' },
          { t: { es: 'Envío', en: 'Sending' }, d: { es: 'Envío a bases de 5.000 a 50.000 contactos.', en: 'Sending to lists of 5,000 to 50,000 contacts.' } },
        ],
      },
      decisions: [
        { t: { es: 'HTML pensado para correo', en: 'HTML built for email' }, d: { es: 'Maquetación con tablas y estilos en línea, que es lo que respetan los clientes de correo.', en: 'Layout with tables and inline styles, which is what email clients respect.' } },
        { t: { es: 'Cada cliente en su plataforma', en: 'Each client on their own platform' }, d: { es: 'Trabajé en Sendy, Brevo o Connectif según lo que usaba cada uno.', en: 'I worked in Sendy, Brevo or Connectif depending on what each one used.' } },
      ],
      deploy: {
        title: { es: 'Plataformas', en: 'Platforms' },
        items: [
          { es: 'Sendy, Brevo y Connectif, según la plataforma que usaba cada cliente.', en: 'Sendy, Brevo and Connectif, depending on what each client used.' },
          { es: 'Audiencias en México y Colombia.', en: 'Audiences in Mexico and Colombia.' },
        ],
      },
      contribution: [
        { es: 'Diseño y maquetación de los correos.', en: 'Designed and built the emails.' },
        { es: 'Configuración de envíos y automatizaciones en cada plataforma.', en: 'Set up sends and automations on each platform.' },
      ],
      result: [
        { value: '10–30', label: { es: 'campañas', en: 'campaigns' } },
        { value: '50.000', label: { es: 'contactos en la base más grande', en: 'contacts in the largest list' } },
        { value: '2', label: { es: 'países', en: 'countries' } },
      ],
      stack: [
        { name: 'Figma', use: { es: 'Diseño de correos y plantillas', en: 'Email and template design' } },
        { name: 'HTML', use: { es: 'Maquetación de los correos', en: 'Email build' } },
        { name: 'Sendy · Brevo · Connectif', use: { es: 'Envío y automatizaciones', en: 'Sending and automations' } },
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

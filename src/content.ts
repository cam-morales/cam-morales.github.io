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
  portrait: 'img/retrato-pixel.png',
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
    portraitAlt: { es: 'Retrato de Camilo Morales en pixel art', en: 'Pixel art portrait of Camilo Morales' },
  },
  contact: {
    title: { es: 'Escríbeme.', en: 'Get in touch.' },
    text: {
      es: 'Estoy en Bogotá, Colombia (UTC-5). Respondo sobre oportunidades de empleo y proyectos freelance.',
      en: "I'm in Bogotá, Colombia (UTC-5). I reply to job opportunities and freelance projects.",
    },
  },
  footer: {
    rights: { es: 'Hecho con React, TypeScript y Tailwind.', en: 'Built with React, TypeScript and Tailwind.' },
    role: { es: 'Desarrollador Full Stack · Bogotá, Colombia', en: 'Full Stack Developer · Bogotá, Colombia' },
    sections: { es: 'Secciones', en: 'Sections' },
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
  context: { title: L; body: L }
  steps: { title: L; items: { t: L; d: L }[] }
  deploy: { title: L; items: L[] }
  extra?: { title: L; body: L }
  result: { value: string; label: L }[]
  stack: string[]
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
      context: {
        title: { es: 'El problema', en: 'The problem' },
        body: {
          es: 'Buscar clientes en LinkedIn era un trabajo manual: revisar publicaciones una por una, decidir quién podía necesitar los servicios de la empresa y escribir a mano el primer mensaje. Tomaba tiempo cada semana y el resultado dependía de quién lo hiciera.',
          en: 'Finding clients on LinkedIn was manual work: going through posts one by one, deciding who might need the company’s services and writing the first message by hand. It took time every week and the result depended on who did it.',
        },
      },
      steps: {
        title: { es: 'Cómo funciona', en: 'How it works' },
        items: [
          {
            t: { es: 'Disparador programado', en: 'Scheduled trigger' },
            d: { es: 'El flujo se ejecuta solo, en un horario fijo, sin que nadie tenga que iniciarlo.', en: 'The workflow runs on its own on a fixed schedule, with nobody needing to start it.' },
          },
          {
            t: { es: 'Búsqueda en LinkedIn', en: 'LinkedIn search' },
            d: { es: 'Un actor de Apify extrae publicaciones según las búsquedas definidas. Luego se normalizan las URLs para poder compararlas.', en: 'An Apify actor scrapes posts for the configured searches. URLs are then normalised so they can be compared.' },
          },
          {
            t: { es: 'Filtro de duplicados', en: 'Duplicate filter' },
            d: { es: 'Se lee la hoja de Google Sheets con lo ya registrado y se descartan las publicaciones y los leads vistos antes.', en: 'The Google Sheets record is read and posts and leads seen before are dropped.' },
          },
          {
            t: { es: 'Agente 1: intención', en: 'Agent 1: intent' },
            d: { es: 'Un modelo de lenguaje evalúa cada lead y responde en un formato fijo. Solo los de alta intención siguen; el resto se descarta.', en: 'A language model scores each lead and answers in a fixed format. Only high-intent leads move on; the rest are dropped.' },
          },
          {
            t: { es: 'Agente 2: correo', en: 'Agent 2: email' },
            d: { es: 'Un segundo agente redacta un primer contacto personalizado con los datos de la publicación y de la intención detectada.', en: 'A second agent drafts a personalised first message using the post and the detected intent.' },
          },
          {
            t: { es: 'Registro del lead', en: 'Lead record' },
            d: { es: 'El lead se guarda o actualiza en Google Sheets con su correo listo para enviar.', en: 'The lead is saved or updated in Google Sheets with its email ready to send.' },
          },
        ],
      },
      deploy: {
        title: { es: 'Despliegue y confiabilidad', en: 'Deployment and reliability' },
        items: [
          { es: 'Corre en la instancia de n8n autoalojada de la empresa, con ejecución programada.', en: 'Runs on the company’s self-hosted n8n instance, on a schedule.' },
          { es: 'Los modelos de IA se llaman a través de OpenRouter, lo que permite cambiar de modelo sin reescribir el flujo.', en: 'AI models are called through OpenRouter, so models can be swapped without rewriting the workflow.' },
          { es: 'Cada agente tiene una cadena de modelos de respaldo: si el principal falla, la rama de error reintenta con otro y el flujo no se detiene.', en: 'Each agent has a chain of fallback models: if the main one fails, the error branch retries with another and the run keeps going.' },
          { es: 'Google Sheets funciona como registro compartido y como memoria para no repetir leads.', en: 'Google Sheets acts as the shared record and as memory to avoid repeating leads.' },
        ],
      },
      result: [
        { value: '15–25', label: { es: 'leads por semana', en: 'leads per week' } },
        { value: '2', label: { es: 'agentes de IA', en: 'AI agents' } },
        { value: '0', label: { es: 'búsquedas manuales', en: 'manual searches' } },
      ],
      stack: ['n8n', 'Apify', 'OpenRouter', 'Google Sheets'],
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
      context: {
        title: { es: 'El problema', en: 'The problem' },
        body: {
          es: 'La información de clientes, proveedores, ingresos y campañas vivía en varias hojas de Excel. Cada área tenía su versión, los datos se repetían y era difícil saber cuál estaba al día.',
          en: 'Client, supplier, revenue and campaign data lived in several Excel files. Each area had its own version, data was duplicated and it was hard to know which one was current.',
        },
      },
      steps: {
        title: { es: 'Qué incluye', en: 'What it includes' },
        items: [
          { t: { es: 'Clientes y dominios', en: 'Clients and domains' }, d: { es: 'Ficha de cada cliente con sus dominios y servicios contratados.', en: 'A profile for each client with their domains and services.' } },
          { t: { es: 'Proveedores', en: 'Suppliers' }, d: { es: 'Registro de proveedores y de los servicios y gastos asociados.', en: 'Supplier records with their related services and costs.' } },
          { t: { es: 'Ingresos', en: 'Revenue' }, d: { es: 'Ingresos por línea de negocio, con sus líneas de presupuesto.', en: 'Revenue by business line, with budget lines.' } },
          { t: { es: 'Campañas', en: 'Campaigns' }, d: { es: 'Campañas con sus documentos de soporte adjuntos.', en: 'Campaigns with their supporting documents attached.' } },
          { t: { es: 'Pauta', en: 'Ad spend' }, d: { es: 'Seguimiento de la pauta con tableros y división por cliente.', en: 'Ad spend tracking with dashboards and a per-client split.' } },
          { t: { es: 'Usuarios y roles', en: 'Users and roles' }, d: { es: 'Inicio de sesión con Google y permisos según el rol.', en: 'Google sign-in and role-based permissions.' } },
        ],
      },
      deploy: {
        title: { es: 'Arquitectura y despliegue', en: 'Architecture and deployment' },
        items: [
          { es: 'Backend en Flask (Python 3.12, gestionado con uv) que expone una API REST.', en: 'Flask backend (Python 3.12, managed with uv) exposing a REST API.' },
          { es: 'Frontend en React con Vite. Al compilar, el resultado se integra en Flask, que sirve la aplicación completa desde un solo servicio.', en: 'React frontend with Vite. The build output is integrated into Flask, which serves the whole app from a single service.' },
          { es: 'Firestore como base de datos y Firebase Auth para el inicio de sesión con Google.', en: 'Firestore as the database and Firebase Auth for Google sign-in.' },
          { es: 'En desarrollo se usa el emulador de Firebase en Docker Compose, para no tocar los datos reales.', en: 'Development uses the Firebase emulator in Docker Compose, so real data is never touched.' },
          { es: 'Se empaqueta como imagen Docker, se publica en Artifact Registry y se despliega en Google Cloud Run.', en: 'Packaged as a Docker image, pushed to Artifact Registry and deployed to Google Cloud Run.' },
        ],
      },
      result: [
        { value: '1', label: { es: 'sistema en lugar de varias hojas de Excel', en: 'system instead of several spreadsheets' } },
        { value: '6', label: { es: 'módulos de operación', en: 'operations modules' } },
      ],
      stack: ['Python', 'Flask', 'React', 'Vite', 'Firebase', 'Docker', 'Google Cloud Run'],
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
      context: {
        title: { es: 'El objetivo', en: 'The goal' },
        body: {
          es: 'El cliente publicaba recursos gratuitos en LinkedIn y recibía muchos comentarios, pero esa interacción no se convertía en contactos que pudiera volver a contactar.',
          en: 'The client posted free resources on LinkedIn and got plenty of comments, but that engagement never turned into contacts they could reach again.',
        },
      },
      steps: {
        title: { es: 'Cómo funciona', en: 'How it works' },
        items: [
          { t: { es: 'Publicación', en: 'Post' }, d: { es: 'El cliente ofrece un recurso gratuito y pide comentar una palabra clave.', en: 'The client offers a free resource and asks people to comment a keyword.' } },
          { t: { es: 'Respuesta automática', en: 'Automatic reply' }, d: { es: 'LeadShark detecta los comentarios con la palabra clave y envía el enlace a la landing.', en: 'LeadShark detects comments with the keyword and sends the landing page link.' } },
          { t: { es: 'Landing', en: 'Landing page' }, d: { es: 'Página en WordPress hecha según el manual de marca del cliente, con un formulario de registro.', en: 'A WordPress page built to the client’s brand guidelines, with a sign-up form.' } },
          { t: { es: 'Entrega', en: 'Delivery' }, d: { es: 'Al registrarse, la persona recibe el recurso por correo y queda en la base de contactos.', en: 'After signing up, the person gets the resource by email and joins the contact list.' } },
        ],
      },
      deploy: {
        title: { es: 'Detalles', en: 'Details' },
        items: [
          { es: 'La landing se publicó en el sitio WordPress del cliente, respetando su identidad visual.', en: 'The landing page was published on the client’s WordPress site, following their visual identity.' },
          { es: 'Todo el recorrido, del comentario al correo, funciona sin intervención manual.', en: 'The whole journey, from comment to email, runs without manual work.' },
        ],
      },
      result: [{ value: '+200', label: { es: 'registros', en: 'sign-ups' } }],
      stack: ['LeadShark', 'WordPress'],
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
      context: {
        title: { es: 'El trabajo', en: 'The work' },
        body: {
          es: 'Clientes con bases de contactos grandes en México y Colombia necesitaban enviar correos informativos de forma constante, cada uno en su propia plataforma.',
          en: 'Clients with large contact lists in Mexico and Colombia needed to send informational emails regularly, each one on their own platform.',
        },
      },
      steps: {
        title: { es: 'Cómo lo hacía', en: 'How I did it' },
        items: [
          { t: { es: 'Diseño', en: 'Design' }, d: { es: 'Diseño de correos y plantillas en Figma.', en: 'Email and template design in Figma.' } },
          { t: { es: 'Maquetación', en: 'Build' }, d: { es: 'Correos en HTML compatibles con los principales clientes de correo.', en: 'HTML emails that render in the main email clients.' } },
          { t: { es: 'Automatización', en: 'Automation' }, d: { es: 'Configuración de los envíos y automatizaciones en la plataforma de cada cliente.', en: 'Setting up sends and automations on each client’s platform.' } },
          { t: { es: 'Envío', en: 'Sending' }, d: { es: 'Envío a bases de 5.000 a 50.000 contactos.', en: 'Sending to lists of 5,000 to 50,000 contacts.' } },
        ],
      },
      deploy: {
        title: { es: 'Plataformas', en: 'Platforms' },
        items: [
          { es: 'Sendy, Brevo y Connectif, según la plataforma que usaba cada cliente.', en: 'Sendy, Brevo and Connectif, depending on what each client used.' },
          { es: 'Audiencias en México y Colombia.', en: 'Audiences in Mexico and Colombia.' },
        ],
      },
      result: [
        { value: '10–30', label: { es: 'campañas', en: 'campaigns' } },
        { value: '50.000', label: { es: 'contactos en la base más grande', en: 'contacts in the largest list' } },
        { value: '2', label: { es: 'países', en: 'countries' } },
      ],
      stack: ['Sendy', 'Brevo', 'Connectif', 'HTML', 'Figma'],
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

// Matriz de tecnologías: cada fila marca solo los proyectos donde se usó.
export const stackProjects = [
  { key: 'dapsite', label: 'dapsite' },
  { key: 'aco', label: 'Grupo ACO' },
  { key: 'plataforma', label: { es: 'Plataforma', en: 'Platform' } },
  { key: 'agente', label: { es: 'Agente n8n', en: 'n8n agent' } },
  { key: 'finanzas', label: 'FinanzasApp' },
  { key: 'portafolio', label: { es: 'Portafolio', en: 'Portfolio' } },
] as const

export type StackKey = (typeof stackProjects)[number]['key']

export const stackGroups: { title: L; items: { name: string; in: StackKey[] }[] }[] = [
  {
    title: { es: 'Backend', en: 'Backend' },
    items: [
      { name: 'Python', in: ['dapsite', 'aco', 'plataforma'] },
      { name: 'FastAPI', in: ['dapsite', 'aco'] },
      { name: 'Flask', in: ['plataforma'] },
      { name: 'SQLAlchemy', in: ['dapsite', 'aco'] },
      { name: 'MySQL', in: ['dapsite', 'aco'] },
      { name: 'Firebase', in: ['plataforma'] },
    ],
  },
  {
    title: { es: 'Frontend', en: 'Frontend' },
    items: [
      { name: 'React', in: ['dapsite', 'aco', 'plataforma', 'portafolio'] },
      { name: 'TypeScript', in: ['dapsite', 'aco', 'portafolio'] },
      { name: 'Vite', in: ['dapsite', 'aco', 'plataforma', 'portafolio'] },
      { name: 'Tailwind CSS', in: ['dapsite', 'aco', 'plataforma', 'portafolio'] },
    ],
  },
  {
    title: { es: 'Automatización e IA', en: 'Automation & AI' },
    items: [
      { name: 'n8n', in: ['agente'] },
      { name: 'Apify', in: ['agente'] },
      { name: 'OpenRouter', in: ['agente'] },
      { name: 'Claude Code', in: ['dapsite', 'portafolio'] },
    ],
  },
  {
    title: { es: 'Mobile', en: 'Mobile' },
    items: [
      { name: 'Kotlin', in: ['finanzas'] },
      { name: 'Jetpack Compose', in: ['finanzas'] },
      { name: 'Room', in: ['finanzas'] },
    ],
  },
  {
    title: { es: 'Despliegue', en: 'Deployment' },
    items: [{ name: 'Docker', in: ['plataforma'] }],
  },
]

export const dailyTools = ['Git', 'GitHub', 'Bruno', 'Postman', 'WordPress', 'Figma']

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

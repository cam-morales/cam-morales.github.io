# Camilo Morales · Portafolio

Portafolio personal en español e inglés: **https://cam-morales.github.io**

Desarrollador Full Stack en Bogotá. Aplicaciones web con Python, FastAPI y React, y automatizaciones con n8n e IA.

## Stack

- React 19 + TypeScript + Vite
- Tailwind CSS 4
- React Router (HashRouter, para GitHub Pages)
- Íconos de [Simple Icons](https://simpleicons.org)

## Estructura

```
src/
  content.ts          # Todos los textos (ES/EN) y los datos de los proyectos
  i18n.tsx            # Cambio de idioma
  components/
    Hero.tsx          # Portada
    Sections.tsx      # Experiencia, proyectos, stack, sobre mí, contacto y pie
    ProjectCard.tsx   # Tarjeta de proyecto (captura, celulares o diagrama)
    Diagrams.tsx      # Diagramas animados de los proyectos sin captura
  pages/
    CaseStudy.tsx     # Ficha de cada proyecto privado
```

Para cambiar un texto, se edita `src/content.ts`.

## Desarrollo

```bash
npm install
npm run dev
```

Cada cambio en `main` se publica solo con GitHub Actions (`.github/workflows/deploy.yml`).

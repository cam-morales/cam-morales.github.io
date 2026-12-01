import { useState } from 'react'
import { HashRouter, Route, Routes } from 'react-router-dom'
import { LangProvider } from './i18n'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Intro from './components/Intro'
import Starfield from './components/Starfield'
import { About, Contact, Experience, Footer, Projects, Stack } from './components/Sections'
import CaseStudy from './pages/CaseStudy'

// La animación de entrada se muestra una vez por sesión y no con movimiento reducido.
function shouldShowIntro() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  if (sessionStorage.getItem('intro-visto')) return false
  sessionStorage.setItem('intro-visto', '1')
  return true
}

function Home({ ready }: { ready: boolean }) {
  return (
    <main>
      <Hero ready={ready} />
      <Experience />
      <Projects />
      <Stack />
      <About />
      <Contact />
    </main>
  )
}

export default function App() {
  const [showIntro] = useState(shouldShowIntro)
  const [ready, setReady] = useState(!showIntro)

  return (
    <LangProvider>
      <HashRouter>
        {showIntro && <Intro onDone={() => setReady(true)} />}
        <Starfield />
        <Nav />
        <Routes>
          <Route path="/" element={<Home ready={ready} />} />
          <Route path="/proyectos/:slug" element={<CaseStudy />} />
          <Route path="*" element={<Home ready={ready} />} />
        </Routes>
        <Footer />
      </HashRouter>
    </LangProvider>
  )
}

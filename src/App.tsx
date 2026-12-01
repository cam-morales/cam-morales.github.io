import { HashRouter, Route, Routes } from 'react-router-dom'
import { LangProvider } from './i18n'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Starfield from './components/Starfield'
import { About, Contact, Experience, Footer, Projects, Stack } from './components/Sections'
import CaseStudy from './pages/CaseStudy'

function Home() {
  return (
    <main>
      <Hero />
      <Experience />
      <Projects />
      <Stack />
      <About />
      <Contact />
    </main>
  )
}

export default function App() {
  return (
    <LangProvider>
      <HashRouter>
        <Starfield />
        <Nav />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/proyectos/:slug" element={<CaseStudy />} />
          <Route path="*" element={<Home />} />
        </Routes>
        <Footer />
      </HashRouter>
    </LangProvider>
  )
}

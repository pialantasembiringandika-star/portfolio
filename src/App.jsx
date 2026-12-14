import { useState } from 'react'
import { AnimatePresence, MotionConfig, useReducedMotion } from 'framer-motion'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Projects from './components/Projects.jsx'
import Experience from './components/Experience.jsx'
import Collaborations from './components/Collaborations.jsx'
import Skills from './components/Skills.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import Preloader from './components/Preloader.jsx'

export default function App() {
  // Pengunjung yang meminta gerakan minimal langsung masuk tanpa preloader
  const reduced = useReducedMotion()
  const [ready, setReady] = useState(reduced)
  const [loading, setLoading] = useState(!reduced)

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {loading && <Preloader key="preloader" onOpen={() => setReady(true)} onDone={() => setLoading(false)} />}
      </AnimatePresence>
      <Navbar />
      <main>
        <Hero ready={ready} />
        <About />
        <Projects />
        <Experience />
        <Collaborations />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  )
}

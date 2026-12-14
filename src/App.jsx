import { useState } from 'react'
import { AnimatePresence, MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Projects from './components/Projects.jsx'
import Experience from './components/Experience.jsx'
import Collaborations from './components/Collaborations.jsx'
import Skills from './components/Skills.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import HologramBackground from './components/HologramBackground.jsx'
import Preloader from './components/Preloader.jsx'

export default function App() {
  const [ready, setReady] = useState(false)
  const [loading, setLoading] = useState(true)

  return (
    <MotionConfig reducedMotion="user">
      {/* atas permintaan pemilik situs, portal selalu tampil, juga saat "kurangi gerakan" aktif */}
      <MotionConfig reducedMotion="never">
        <AnimatePresence>
          {loading && <Preloader key="preloader" onOpen={() => setReady(true)} onDone={() => setLoading(false)} />}
        </AnimatePresence>
      </MotionConfig>
      <HologramBackground />
      <div className="relative z-10" inert={!ready}>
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
      </div>
    </MotionConfig>
  )
}

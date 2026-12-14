import { useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { navigation, profile } from '../data/portfolioData.js'
import SoundToggle from './SoundToggle.jsx'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 })

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line/60 bg-ink/90 backdrop-blur-md">
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="absolute inset-x-0 top-0 h-0.5 origin-left bg-gradient-to-r from-lavender to-amber shadow-[0_0_10px_1px_rgb(155_123_255/.8)]"
      />
      <nav className="shell flex h-16 items-center justify-between" aria-label="Navigasi utama">
        <a href="#home" className="font-display text-lg font-bold tracking-tight" onClick={() => setOpen(false)}>
          {profile.shortName}
        </a>

        <ul className="mr-4 ml-auto hidden items-center gap-8 text-[0.95rem] text-muted lg:flex">
          {navigation.map((item) => (
            <li key={item.href}>
              <a href={item.href} className="transition-colors hover:text-paper">
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="-mr-3 flex items-center">
        <SoundToggle />
        <button
          type="button"
          className="grid size-12 place-items-center lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Tutup menu' : 'Buka menu'}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        </div>
      </nav>

      {open && (
        <ul id="mobile-menu" className="shell border-t border-line pt-3 pb-6 lg:hidden">
          {navigation.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={() => setOpen(false)}
                className="block py-3 font-display text-2xl font-semibold"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}

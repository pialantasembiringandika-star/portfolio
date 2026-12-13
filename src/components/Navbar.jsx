import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { navigation, profile } from '../data/portfolioData.js'

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line/60 bg-ink/90 backdrop-blur-md">
      <nav className="shell flex h-16 items-center justify-between" aria-label="Navigasi utama">
        <a href="#home" className="font-display text-lg font-bold tracking-tight" onClick={() => setOpen(false)}>
          {profile.shortName}
        </a>

        <ul className="hidden items-center gap-8 text-[0.95rem] text-muted lg:flex">
          {navigation.map((item) => (
            <li key={item.href}>
              <a href={item.href} className="transition-colors hover:text-paper">
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="-mr-3 grid size-12 place-items-center lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Tutup menu' : 'Buka menu'}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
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

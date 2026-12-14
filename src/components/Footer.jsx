import Reveal from './Reveal.jsx'
import { step } from '../lib/motion.js'
import { profile } from '../data/portfolioData.js'

export default function Footer() {
  return (
    <footer className="shell flex flex-col gap-6 py-14 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <Reveal>
          <p className="font-display text-xl font-bold tracking-tight">{profile.name}</p>
        </Reveal>
        <Reveal delay={step}>
          <p className="mt-1 text-muted">“{profile.tagline}”</p>
        </Reveal>
      </div>
      <Reveal delay={2 * step}>
        <p className="text-sm text-muted">
          © {new Date().getFullYear()} {profile.fullName}
        </p>
      </Reveal>
    </footer>
  )
}

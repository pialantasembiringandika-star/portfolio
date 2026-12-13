import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, Download } from 'lucide-react'
import { profile } from '../data/portfolioData.js'
import { asset } from '../lib/asset.js'

const ease = [0.22, 1, 0.36, 1]

export default function Hero() {
  const [photoMissing, setPhotoMissing] = useState(false)

  return (
    <section id="home" className="shell grid items-center gap-12 pt-28 pb-20 lg:min-h-dvh lg:grid-cols-[1.35fr_1fr] lg:gap-16 lg:pt-24 lg:pb-12">
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease }}
      >
        <h1 className="text-[clamp(3.1rem,15vw,6rem)] leading-[0.88] font-extrabold tracking-[-0.045em] lg:text-[clamp(5rem,7.8vw,8rem)]">
          {profile.name.split(' ').map((word) => (
            <span key={word} className="block">
              {word}{' '}
            </span>
          ))}
        </h1>

        <p className="mt-6 text-[clamp(0.9rem,4.1vw,1.25rem)] font-semibold text-amber">{profile.title}</p>
        <p className="mt-5 font-display text-2xl font-medium tracking-tight sm:text-3xl">“{profile.tagline}”</p>
        <p className="mt-4 max-w-[58ch] leading-relaxed text-muted">{profile.intro}</p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#projects" className="btn-primary">
            View My Work <ArrowDown size={18} />
          </a>
          <a href="#contact" className="btn-outline">
            Let's Collaborate
          </a>
          <a href={asset(profile.cv)} download className="btn-outline">
            <Download size={18} /> Download CV
          </a>
        </div>
      </motion.div>

      <motion.div
        className="relative mx-auto w-full max-w-sm p-4 lg:max-w-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.1, delay: 0.15 }}
      >
        {/* Sudut bingkai viewfinder kamera */}
        <span className="absolute top-0 left-0 size-12 border-t-2 border-l-2 border-amber" />
        <span className="absolute right-0 bottom-0 size-12 border-r-2 border-b-2 border-amber" />

        <div className="aspect-[4/5] overflow-hidden bg-surface lg:max-h-[76dvh] lg:w-full">
          {photoMissing ? (
            <div className="grid size-full place-items-center font-display text-8xl font-extrabold text-lavender">
              {profile.monogram}
            </div>
          ) : (
            <img
              src={asset(profile.photo)}
              alt={`Potret ${profile.fullName}`}
              fetchPriority="high"
              onError={() => setPhotoMissing(true)}
              className="size-full object-cover object-top"
            />
          )}
        </div>
      </motion.div>
    </section>
  )
}

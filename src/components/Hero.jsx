import { useState } from 'react'
import { MotionConfig, motion } from 'framer-motion'
import { ArrowDown, Download } from 'lucide-react'
import { profile } from '../data/portfolioData.js'
import { asset } from '../lib/asset.js'
import Reveal from './Reveal.jsx'
import { ease, step } from '../lib/motion.js'

// Gerakan mengambang lambat untuk cahaya latar (CSS agar tetap ringan)
const orb = 'pointer-events-none absolute rounded-full motion-reduce:animate-none'

export default function Hero({ ready }) {
  const [photoMissing, setPhotoMissing] = useState(false)

  return (
    <div className="relative overflow-hidden">
      <div aria-hidden="true" className={`${orb} -top-40 -left-40 size-[36rem] animate-[drift_11s_ease-in-out_infinite_alternate] bg-[radial-gradient(circle,rgb(155_123_255/.18),transparent_65%)]`} />
      <div aria-hidden="true" className={`${orb} -right-40 -bottom-48 size-[34rem] animate-[drift_14s_ease-in-out_infinite_alternate-reverse] bg-[radial-gradient(circle,rgb(244_207_88/.11),transparent_65%)]`} />
      {/* dive-in: konten maju dari dalam portal */}
      <MotionConfig reducedMotion="never">
      <motion.section
        id="home"
        initial={{ opacity: 0, scale: 0.86, filter: 'blur(8px)' }}
        animate={ready ? { opacity: 1, scale: 1, filter: 'blur(0px)', transitionEnd: { filter: 'none' } } : undefined}
        transition={{ duration: 0.7, ease }}
        className="relative shell grid items-center gap-12 pt-28 pb-20 lg:min-h-dvh lg:grid-cols-[1.35fr_1fr] lg:gap-16 lg:pt-24 lg:pb-12">
      {/* isi Hero tetap mengikuti setelan gerakan pengunjung */}
      <MotionConfig reducedMotion="user">
      <div>
        <Reveal ready={ready} delay={0 * step}>
        <h1 className="text-[clamp(3.1rem,15vw,6rem)] leading-[0.88] font-extrabold tracking-[-0.045em] lg:text-[clamp(5rem,7.8vw,8rem)]">
          {profile.name.split(' ').map((word) => (
            <span key={word} className="block">
              {word}{' '}
            </span>
          ))}
        </h1>
        </Reveal>

        <Reveal ready={ready} delay={1 * step}>
          <p className="mt-6 text-[clamp(0.9rem,4.1vw,1.25rem)] font-semibold text-amber">{profile.title}</p>
        </Reveal>
        <Reveal ready={ready} delay={2 * step}>
          <p className="mt-5 font-display text-2xl font-medium tracking-tight sm:text-3xl">“{profile.tagline}”</p>
        </Reveal>
        <Reveal ready={ready} delay={3 * step}>
          <p className="mt-4 max-w-[58ch] leading-relaxed text-muted">{profile.intro}</p>
        </Reveal>

        <div className="mt-8 flex flex-wrap gap-3">
          <Reveal ready={ready} delay={4 * step}>
            <a href="#projects" className="btn-primary">
              View My Work <ArrowDown size={18} />
            </a>
          </Reveal>
          <Reveal ready={ready} delay={5 * step}>
            <a href="#contact" className="btn-outline">
              Let's Collaborate
            </a>
          </Reveal>
          <Reveal ready={ready} delay={6 * step}>
            <a href={asset(profile.cv)} download className="btn-outline">
              <Download size={18} /> Download CV
            </a>
          </Reveal>
        </div>
      </div>

      <Reveal ready={ready} delay={3 * step} scale={0.94} className="mx-auto w-full max-w-sm lg:max-w-none" inner="relative p-4">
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
      </Reveal>
      </MotionConfig>
      </motion.section>
      </MotionConfig>
    </div>
  )
}

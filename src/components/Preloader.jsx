import { useEffect, useState } from 'react'
import { animate, motion, useMotionTemplate, useMotionValue, useTransform } from 'framer-motion'
import { profile } from '../data/portfolioData.js'
import { playDive, playIntro } from '../utils/portalAudio.js'
import SoundToggle from './SoundToggle.jsx'

const COUNT = 1.6 // detik penghitung 00–100
const DIVE = 0.7 // detik menembus portal
const diveEase = [0.76, 0, 0.24, 1]

// Tiga cincin lensa dari luar ke dalam. spin: arah dan jumlah derajat sampai 100%
const rings = [
  { radius: 96, color: 'var(--color-amber)', dash: '150 52 30 52', spin: 420 },
  { radius: 83, color: 'var(--color-lavender)', dash: '90 28 6 28', spin: -600 },
  { radius: 70, color: 'var(--color-amber)', dash: '40 18 2 18', spin: 780 },
]

function Ring({ progress, radius, color, dash, spin }) {
  // makin mendekati 100% putarannya makin cepat (suku pangkat tiga)
  const rotate = useTransform(progress, (p) => spin * (0.25 * (p / 100) + 0.75 * (p / 100) ** 3))
  return (
    <motion.svg viewBox="0 0 200 200" fill="none" className="absolute inset-0 size-full" style={{ rotate }}>
      <circle cx="100" cy="100" r={radius} stroke={color} strokeWidth="5" strokeOpacity=".12" />
      <circle cx="100" cy="100" r={radius} stroke={color} strokeWidth="1.2" strokeDasharray={dash} />
      <circle cx="100" cy="100" r={radius - 5} stroke={color} strokeOpacity=".3" strokeWidth=".5" />
    </motion.svg>
  )
}

// onOpen: portal mulai membuka (konten di belakang mulai maju). onDone: layar sudah bersih.
export default function Preloader({ onOpen, onDone }) {
  const [diving, setDiving] = useState(false)
  const progress = useMotionValue(0)
  const label = useTransform(progress, (v) => `${String(Math.round(v)).padStart(2, '0')}%`)

  // Lubang portal dari titik tengah, radius dalam vmax (78 menutupi sudut layar)
  const r = useMotionValue(0)
  const mask = useMotionTemplate`radial-gradient(circle at 50% 50%, transparent ${r}vmax, #000 calc(${r}vmax + 1px))`
  const glow = useMotionTemplate`radial-gradient(circle at 50% 50%, transparent calc(${r}vmax - 14px), rgb(244 207 88 / .85) ${r}vmax, rgb(155 123 255 / .45) calc(${r}vmax + 18px), transparent calc(${r}vmax + 80px))`

  useEffect(() => {
    const root = document.documentElement
    root.style.overflow = 'hidden'
    window.scrollTo({ top: 0, behavior: 'instant' })
    const stopIntro = playIntro(COUNT)
    let hole
    const count = animate(progress, 100, {
      duration: COUNT,
      ease: [0.45, 0, 0.55, 1],
      onComplete: () => {
        playDive()
        setDiving(true)
        onOpen()
        hole = animate(r, 78, { duration: DIVE, ease: diveEase, onComplete: onDone })
      },
    })
    return () => {
      stopIntro()
      count.stop()
      hole?.stop()
      root.style.overflow = ''
    }
  }, [])

  return (
    <motion.div className="fixed inset-0 z-50 overflow-hidden" exit={{ opacity: 0 }} transition={{ duration: 0.15 }}>
      <motion.div className="absolute inset-0 bg-[#09090b]" style={{ maskImage: mask, WebkitMaskImage: mask }} />
      {diving && <motion.div aria-hidden="true" className="absolute inset-0" style={{ background: glow }} />}

      {/* cincin di luar mask supaya tetap terlihat saat melesat melewati kamera */}
      <div className="absolute inset-0 grid place-items-center">
        <motion.div
          aria-hidden="true"
          className="relative size-[min(84vw,22rem)] rounded-full shadow-[0_0_60px_rgb(155_123_255/.18),inset_0_0_60px_rgb(244_207_88/.1)]"
          initial={{ scale: 1, opacity: 1 }}
          animate={diving ? { scale: 16, opacity: 0 } : undefined}
          transition={{ duration: DIVE, ease: diveEase }}
        >
          {rings.map((ring) => (
            <Ring key={ring.radius} progress={progress} {...ring} />
          ))}
        </motion.div>

        <motion.div
          className="absolute text-center"
          animate={{ opacity: diving ? 0 : 1, scale: diving ? 1.6 : 1 }}
          transition={{ duration: 0.25 }}
        >
          <p className="font-display text-4xl font-extrabold tracking-[0.12em] text-paper">{profile.monogram}</p>
          <p className="mt-2 text-[0.6rem] font-semibold tracking-[0.3em] text-muted">ENTERING PORTFOLIO</p>
          <motion.p className="mt-2 font-display text-xl font-semibold text-amber tabular-nums">{label}</motion.p>
        </motion.div>
      </div>

      <SoundToggle className="absolute right-4 bottom-4" />
    </motion.div>
  )
}

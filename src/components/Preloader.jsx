import { useEffect, useState } from 'react'
import { animate, motion, useMotionTemplate, useMotionValue, useTransform } from 'framer-motion'
import { profile } from '../data/portfolioData.js'

const COUNT = 1.15 // detik penghitung 00–100
const OPEN = 0.8 // detik portal membuka
const blades = [0, 60, 120, 180, 240, 300]

// onOpen: portal mulai membuka (konten di belakang mulai masuk). onDone: layar sudah bersih.
export default function Preloader({ onOpen, onDone }) {
  const [opening, setOpening] = useState(false)
  const progress = useMotionValue(0)
  const label = useTransform(progress, (v) => `${String(Math.round(v)).padStart(2, '0')}%`)

  // Lubang portal: mask radial dari titik tengah, radius dalam vmax (78 menutupi sudut layar)
  const r = useMotionValue(0)
  const mask = useMotionTemplate`radial-gradient(circle at 50% 50%, transparent ${r}vmax, #000 calc(${r}vmax + 1px))`
  const glow = useMotionTemplate`radial-gradient(circle at 50% 50%, transparent calc(${r}vmax - 14px), rgb(244 207 88 / .85) ${r}vmax, rgb(155 123 255 / .45) calc(${r}vmax + 18px), transparent calc(${r}vmax + 80px))`

  useEffect(() => {
    const root = document.documentElement
    root.style.overflow = 'hidden'
    let reveal
    const count = animate(progress, 100, {
      duration: COUNT,
      ease: [0.4, 0, 0.2, 1],
      onComplete: () => {
        setOpening(true)
        onOpen()
        reveal = animate(r, 78, { duration: OPEN, ease: [0.76, 0, 0.24, 1], onComplete: onDone })
      },
    })
    return () => {
      count.stop()
      reveal?.stop()
      root.style.overflow = ''
    }
  }, [])

  return (
    <motion.div className="fixed inset-0 z-50" exit={{ opacity: 0 }} transition={{ duration: 0.15 }}>
      <motion.div
        className="absolute inset-0 grid place-items-center bg-[#09090b]"
        style={{ maskImage: mask, WebkitMaskImage: mask }}
      >
        <motion.div
          className="relative grid size-[min(78vw,19rem)] place-items-center"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: opening ? 0 : 1, scale: opening ? 1.15 : 1 }}
          transition={{ duration: opening ? 0.25 : 0.4 }}
        >
          <svg viewBox="0 0 200 200" fill="none" aria-hidden="true" className="absolute inset-0 size-full">
            <g className="origin-center animate-[spin_9s_linear_infinite]">
              <circle cx="100" cy="100" r="96" stroke="var(--color-amber)" strokeOpacity=".75" strokeDasharray="150 52 30 52" />
              <circle cx="100" cy="100" r="90" stroke="var(--color-line)" strokeWidth="4" strokeDasharray="1 7" />
            </g>
            <g className="origin-center animate-[spin_6s_linear_infinite_reverse]" stroke="var(--color-lavender)" strokeOpacity=".55">
              <circle cx="100" cy="100" r="78" />
              {/* bilah aperture */}
              {blades.map((deg) => (
                <path key={deg} d="M100 22 L164 80" transform={`rotate(${deg} 100 100)`} />
              ))}
            </g>
          </svg>
          <span className="font-display text-4xl font-extrabold tracking-[0.12em] text-paper">{profile.monogram}</span>
        </motion.div>

        <motion.div
          className="absolute inset-x-0 bottom-[12dvh] text-center"
          animate={{ opacity: opening ? 0 : 1 }}
          transition={{ duration: 0.2 }}
        >
          <p className="text-xs font-semibold tracking-[0.3em] text-muted uppercase">{profile.shortName} • Portfolio</p>
          <motion.p className="mt-3 font-display text-2xl font-semibold text-amber tabular-nums">{label}</motion.p>
        </motion.div>
      </motion.div>

      {opening && <motion.div aria-hidden="true" className="absolute inset-0" style={{ background: glow }} />}
    </motion.div>
  )
}

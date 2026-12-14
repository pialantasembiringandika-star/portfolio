import { motion, useScroll, useTransform } from 'framer-motion'

// Latar Dark Hologram. Semua gerakan hanya transform/opacity agar ringan.
const aurora = 'absolute rounded-full blur-3xl motion-reduce:animate-none'
const lines = 'rgb(255 255 255 / .035) 1px, transparent 1px'

export default function HologramBackground() {
  const { scrollYProgress } = useScroll()
  const up = useTransform(scrollYProgress, [0, 1], ['0vh', '-22vh'])
  const down = useTransform(scrollYProgress, [0, 1], ['0vh', '18vh'])

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#09090b]">
      {/* aurora prismatik */}
      <motion.div style={{ y: up }} className="absolute inset-0 opacity-[0.17]">
        <div className={`${aurora} top-[-15%] left-[-20%] size-[70vmax] animate-[drift_16s_ease-in-out_infinite_alternate] bg-[radial-gradient(circle,#22d3ee,transparent_65%)]`} />
        <div className={`${aurora} top-[20%] right-[-25%] size-[75vmax] animate-[drift_21s_ease-in-out_infinite_alternate-reverse] bg-[radial-gradient(circle,#818cf8,transparent_65%)]`} />
      </motion.div>
      <motion.div style={{ y: down }} className="absolute inset-0 opacity-[0.12]">
        <div className={`${aurora} bottom-[-20%] left-[5%] size-[55vmax] animate-[drift_19s_ease-in-out_infinite_alternate] bg-[radial-gradient(circle,#e879f9,transparent_65%)]`} />
        <div className={`${aurora} right-[5%] bottom-[10%] size-[40vmax] animate-[drift_24s_ease-in-out_infinite_alternate-reverse] bg-[radial-gradient(circle,#34d399,transparent_65%)]`} />
      </motion.div>

      {/* grid, memudar ke tepi */}
      <div
        className="absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,#000_30%,transparent_80%)] bg-[size:48px_48px]"
        style={{ backgroundImage: `linear-gradient(to right, ${lines}), linear-gradient(to bottom, ${lines})` }}
      />
      {/* scanline halus */}
      <div className="absolute inset-0 bg-[repeating-linear-gradient(to_bottom,rgb(255_255_255/.014)_0_1px,transparent_1px_4px)]" />
      <div className="absolute inset-x-0 top-0 h-full animate-[scan_9s_linear_infinite] motion-reduce:hidden">
        <div className="h-px bg-gradient-to-r from-transparent via-[#22d3ee]/35 to-transparent" />
      </div>
      {/* kilau yang melintas berkala */}
      <div className="absolute inset-y-[-20%] left-0 w-[30vw] animate-[shine_13s_ease-in-out_infinite] bg-gradient-to-r from-transparent via-white/[0.035] to-transparent motion-reduce:hidden" />
    </div>
  )
}

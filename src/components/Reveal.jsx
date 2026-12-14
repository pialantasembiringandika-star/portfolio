import { motion } from 'framer-motion'
import { ease, viewport } from '../lib/motion.js'

// Animasi naik halus saat elemen terlihat di layar
export default function Reveal({ children, className, delay = 0 }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewport}
      transition={{ duration: 0.7, delay, ease }}
    >
      {children}
    </motion.div>
  )
}

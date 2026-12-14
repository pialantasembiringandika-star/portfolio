import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ease } from '../lib/motion.js'

const variants = {
  hidden: ({ scale }) => ({ opacity: 0, y: 24, scale, transition: { duration: 0.3, ease } }),
  show: ({ delay }) => ({ opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, delay, ease } }),
}

// Muncul saat masuk layar, kembali tersembunyi saat keluar (scroll turun maupun naik).
// Yang dipantau pembungkus diam, yang bergerak isinya: jika elemen yang bergeser ikut
// dipantau, ia bisa berkedip terus di tepi layar.
export default function Reveal({ children, as: Tag = 'div', className, inner, delay = 0, scale = 0.97, ready = true }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: false, amount: 0.15 })

  return (
    <Tag ref={ref} className={className}>
      <motion.div
        className={inner}
        variants={variants}
        custom={{ delay, scale }}
        initial="hidden"
        animate={inView && ready ? 'show' : 'hidden'}
      >
        {children}
      </motion.div>
    </Tag>
  )
}

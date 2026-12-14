import { motion } from 'framer-motion'
import { skills } from '../data/portfolioData.js'
import Reveal from './Reveal.jsx'
import { rise, stagger, viewport } from '../lib/motion.js'

export default function Skills() {
  return (
    <section id="skills" className="shell pb-24 lg:pb-36">
      <Reveal>
        <h2 className="section-title">Skills & Software</h2>
      </Reveal>

        <motion.ul
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4"
        >
          {skills.map(({ name, icon: Icon }) => (
            <motion.li
              key={name}
              variants={rise}
              className="group flex min-w-0 flex-col gap-6 rounded-xl border border-transparent bg-surface p-4 font-semibold transition-[translate,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-lavender/50 hover:shadow-[0_18px_50px_-20px_rgb(155_123_255/.6)] sm:p-6"
            >
              <Icon size={26} strokeWidth={1.6} className="text-lavender transition-[scale] duration-300 group-hover:scale-110" aria-hidden="true" />
              {name}
            </motion.li>
          ))}
        </motion.ul>
    </section>
  )
}

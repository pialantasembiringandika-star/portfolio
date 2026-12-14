import { skills } from '../data/portfolioData.js'
import Reveal from './Reveal.jsx'
import { step } from '../lib/motion.js'

export default function Skills() {
  return (
    <section id="skills" className="shell pb-24 lg:pb-36">
      <Reveal>
        <h2 className="section-title">Skills & Software</h2>
      </Reveal>

      <ul className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
        {skills.map(({ name, icon: Icon }, i) => (
          <Reveal as="li" key={name} delay={(i % 4) * step} className="min-w-0" inner="h-full">
            <div className="holo group flex h-full flex-col gap-6 rounded-xl bg-surface/85 p-4 font-semibold transition-[translate,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_18px_50px_-20px_rgb(129_140_248/.6)] sm:p-6">
              <Icon size={26} strokeWidth={1.6} className="text-lavender transition-[scale] duration-300 group-hover:scale-110" aria-hidden="true" />
              {name}
            </div>
          </Reveal>
        ))}
      </ul>
    </section>
  )
}

import { skills } from '../data/portfolioData.js'
import Reveal from './Reveal.jsx'

export default function Skills() {
  return (
    <section id="skills" className="shell pb-24 lg:pb-36">
      <Reveal>
        <h2 className="section-title">Skills & Software</h2>
      </Reveal>

      <Reveal delay={0.08}>
        <ul className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
          {skills.map(({ name, icon: Icon }) => (
            <li
              key={name}
              className="flex min-w-0 flex-col gap-6 rounded-xl bg-surface p-4 font-semibold sm:p-6"
            >
              <Icon size={26} strokeWidth={1.6} className="text-lavender" aria-hidden="true" />
              {name}
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  )
}

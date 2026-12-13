import { GraduationCap } from 'lucide-react'
import { education, experiences } from '../data/portfolioData.js'
import Reveal from './Reveal.jsx'

export default function Experience() {
  return (
    <section id="experience" className="bg-surface py-24 lg:py-36">
      <div className="shell">
        <Reveal>
          <h2 className="section-title max-w-[16ch]">Professional Experience & Education</h2>
        </Reveal>

        <div className="mt-14">
          {experiences.map((job) => (
            <Reveal key={job.role} className="grid gap-6 border-t border-line py-10 lg:grid-cols-2 lg:gap-20 lg:py-14">
              <div>
                <h3 className="text-2xl leading-tight font-bold tracking-tight sm:text-3xl">{job.role}</h3>
                {job.context && <p className="mt-3 text-lavender">{job.context}</p>}
              </div>
              <ul className="space-y-3 leading-relaxed text-muted">
                {job.tasks.map((task) => (
                  <li key={task} className="flex gap-4">
                    <span className="mt-[0.8em] h-px w-5 shrink-0 bg-amber" aria-hidden="true" />
                    {task}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}

          <Reveal className="grid gap-6 border-t border-line pt-10 lg:grid-cols-2 lg:gap-20 lg:pt-14">
            <h3 className="flex items-center gap-3 text-2xl font-bold tracking-tight sm:text-3xl">
              <GraduationCap className="shrink-0 text-amber" size={30} /> Pendidikan
            </h3>
            <div>
              <p className="font-display text-xl font-semibold sm:text-2xl">{education.school}</p>
              <p className="mt-2 text-muted">{education.program}</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

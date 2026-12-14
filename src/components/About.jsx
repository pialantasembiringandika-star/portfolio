import { about } from '../data/portfolioData.js'
import Reveal from './Reveal.jsx'
import { step } from '../lib/motion.js'

export default function About() {
  const [lead, ...rest] = about.paragraphs

  return (
    <section id="about" className="bg-surface/60 py-24 lg:py-36">
      <div className="shell grid gap-12 lg:grid-cols-[1fr_2fr] lg:gap-20">
        <Reveal>
          <h2 className="section-title">About Me</h2>
        </Reveal>

        <div>
          <Reveal>
            <p className="font-display text-[clamp(1.4rem,2.4vw,2.1rem)] leading-snug font-medium tracking-tight text-pretty">
              {lead}
            </p>
          </Reveal>
          <div className="mt-8 grid gap-6 leading-relaxed text-muted md:grid-cols-2 md:gap-10">
            {rest.map((text, i) => (
              <Reveal key={text} delay={i * step}>
                <p>{text}</p>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-14">
            <h3 className="text-lg font-semibold">Fokus Utama</h3>
          </Reveal>
          <ul className="mt-4 flex flex-wrap gap-x-7 gap-y-2 border-t border-line pt-5 font-display text-xl font-medium text-lavender sm:text-2xl">
            {about.focus.map((item, i) => (
              <Reveal as="li" key={item} delay={i * step}>
                {item}
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

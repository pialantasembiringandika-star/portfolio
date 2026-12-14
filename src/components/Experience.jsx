import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { GraduationCap, Images } from 'lucide-react'
import { education, experiences, independentProjects, productions } from '../data/portfolioData.js'
import { asset } from '../lib/asset.js'
import { step } from '../lib/motion.js'
import { announcePlay } from '../lib/playback.js'
import DrivePlayer from './DrivePlayer.jsx'
import Modal from './Modal.jsx'
import Reveal from './Reveal.jsx'
import VideoPlayer from './VideoPlayer.jsx'

const groups = [
  ['Professional Experience', experiences],
  ['Projects & Production Experience', productions],
  ['Independent Creative Project', independentProjects],
]

function DriveMedia({ videos }) {
  const [index, setIndex] = useState(0)
  return <DrivePlayer project={{ drive: videos, poster: '' }} index={index} onIndex={setIndex} />
}

function Media({ item }) {
  if (item.type === 'drive') return <DriveMedia videos={item.videos} />
  if (item.type === 'video')
    return (
      <figure>
        <VideoPlayer project={item} className="aspect-video" />
        <figcaption className="mt-2 text-sm text-muted">{item.title}</figcaption>
      </figure>
    )
  return (
    <figure>
      <img src={asset(item.src)} alt={item.caption ?? ''} className="mx-auto max-h-[70dvh] w-auto rounded-lg" />
      {item.caption && <figcaption className="mt-2 text-center text-sm text-muted">{item.caption}</figcaption>}
    </figure>
  )
}

export default function Experience() {
  const [open, setOpen] = useState(null)

  const openDocs = (entry) => {
    announcePlay() // hentikan video yang sedang diputar di belakang modal
    document.querySelectorAll('video').forEach((v) => v.pause())
    setOpen(entry)
  }

  return (
    <section id="experience" className="bg-surface/60 py-24 lg:py-36">
      <div className="shell">
        <Reveal>
          <h2 className="section-title max-w-[16ch]">Professional Experience & Education</h2>
        </Reveal>

        {groups.map(([heading, entries]) => (
          <div key={heading} className="mt-16">
            <Reveal>
              <h3 className="mb-6 font-display text-xl font-semibold text-amber sm:text-2xl">{heading}</h3>
            </Reveal>
            {entries.map((entry) => (
              <div key={entry.org} className="grid gap-6 border-t border-line py-10 lg:grid-cols-2 lg:gap-20">
                <div>
                  {entry.featured && (
                    <Reveal>
                      <p className="mb-3 inline-block rounded-full border border-amber px-3 py-1 text-xs font-semibold text-amber">
                        Sorotan
                      </p>
                    </Reveal>
                  )}
                  <Reveal delay={step}>
                    <h4 className="text-2xl leading-tight font-bold tracking-tight sm:text-3xl">{entry.org}</h4>
                  </Reveal>
                  <Reveal delay={2 * step}>
                    <p className="mt-3 text-lavender">{entry.role}</p>
                    {entry.period && <p className="mt-1 text-sm text-muted">{entry.period}</p>}
                  </Reveal>
                  <Reveal delay={3 * step}>
                    <button type="button" onClick={() => openDocs(entry)} className="btn-outline mt-5 min-h-11 px-5 text-sm">
                      <Images size={16} /> Dokumentasi
                    </button>
                  </Reveal>
                </div>
                <ul className="space-y-3 leading-relaxed text-muted">
                  {entry.tasks.map((task, i) => (
                    <Reveal as="li" key={task} delay={i * step} inner="flex gap-4">
                      <span className="mt-[0.8em] h-px w-5 shrink-0 bg-amber" aria-hidden="true" />
                      {task}
                    </Reveal>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        ))}

        <div className="mt-16 grid gap-6 border-t border-line pt-10 lg:grid-cols-2 lg:gap-20 lg:pt-14">
          <Reveal>
            <h3 className="flex items-center gap-3 text-2xl font-bold tracking-tight sm:text-3xl">
              <GraduationCap className="shrink-0 text-amber" size={30} /> Education
            </h3>
          </Reveal>
          <Reveal delay={step}>
            <p className="font-display text-xl font-semibold sm:text-2xl">{education.school}</p>
            <p className="mt-2 text-muted">{education.program}</p>
          </Reveal>
        </div>
      </div>

      <AnimatePresence>
      {open && (
        <Modal key="docs" label={`Dokumentasi ${open.org}`} onClose={() => setOpen(null)}>
          <div className="w-full max-w-4xl">
            <h3 className="text-3xl font-bold tracking-tight">{open.org}</h3>
            <p className="mt-1 mb-8 text-muted">{open.role}</p>
            {open.media.length ? (
              <div className="space-y-8">
                {open.media.map((item, i) => (
                  <Media key={i} item={item} />
                ))}
              </div>
            ) : (
              <p className="rounded-2xl border border-dashed border-line px-6 py-16 text-center text-muted">
                Slot Dokumentasi Tersedia — tambahkan foto atau video di portfolioData.js
              </p>
            )}
          </div>
        </Modal>
      )}
      </AnimatePresence>
    </section>
  )
}

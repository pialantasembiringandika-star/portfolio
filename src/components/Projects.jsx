import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { projectFilters, projects } from '../data/portfolioData.js'
import DrivePlayer from './DrivePlayer.jsx'
import Modal from './Modal.jsx'
import { step } from '../lib/motion.js'
import ProjectCard, { ToolBadges } from './ProjectCard.jsx'
import Reveal from './Reveal.jsx'
import VideoPlayer from './VideoPlayer.jsx'

const ALL = projectFilters[0]

export default function Projects() {
  const [filter, setFilter] = useState(ALL)
  const [cinema, setCinema] = useState(null) // { project, time, index }

  const visible = filter === ALL ? projects : projects.filter((p) => p.categories.includes(filter))

  return (
    <section id="projects" className="shell py-24 lg:py-36">
      <Reveal>
        <h2 className="section-title">Selected Projects</h2>
      </Reveal>

      <div className="mt-10 flex flex-wrap gap-2" role="group" aria-label="Filter kategori proyek">
        {projectFilters.map((name, i) => (
          <Reveal key={name} delay={i * step}>
          <button
            type="button"
            aria-pressed={filter === name}
            onClick={() => setFilter(name)}
            className={`relative min-h-11 rounded-full border px-5 text-[0.95rem] font-medium transition-colors ${
              filter === name
                ? 'border-transparent text-ink'
                : 'border-line text-muted hover:border-lavender hover:text-paper'
            }`}
          >
            {filter === name && (
              <motion.span
                layoutId="activeProjectTab"
                transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                className="absolute -inset-px rounded-full bg-lavender"
              />
            )}
            <span className="relative">{name}</span>
          </button>
          </Reveal>
        ))}
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-2 lg:gap-8">
        <AnimatePresence mode="popLayout">
          {visible.map((project, i) => (
            <motion.div
              key={project.id}
              layout="position"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.2 } }}
              className="min-w-0"
            >
              <Reveal delay={(i % 2) * step} className="h-full" inner="h-full">
                <ProjectCard project={project} onOpen={(p, time, index) => setCinema({ project: p, time, index })} />
              </Reveal>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {visible.length === 0 && (
        <p className="rounded-2xl border border-dashed border-line px-6 py-16 text-center text-muted">
          Karya untuk kategori {filter} sedang disiapkan.
        </p>
      )}

      <AnimatePresence>
      {cinema && (
        <Modal key="cinema" label={cinema.project.title} onClose={() => setCinema(null)}>
          <div className="w-full max-w-6xl">
            {cinema.project.drive ? (
              <DrivePlayer
                project={cinema.project}
                index={cinema.index}
                onIndex={(index) => setCinema({ ...cinema, index })}
                autoPlay
              />
            ) : (
              <VideoPlayer
                project={cinema.project}
                autoPlay
                onLoadedMetadata={(e) => {
                  e.currentTarget.currentTime = cinema.time
                }}
                className="max-h-[70dvh]"
              />
            )}
            <div className="mt-6 grid gap-5 md:grid-cols-[1.6fr_1fr] md:gap-12">
              <div>
                <p className="text-sm font-semibold text-amber">{cinema.project.categories.join(', ')}</p>
                <h3 className="mt-1 text-3xl font-bold tracking-tight">{cinema.project.title}</h3>
                <p className="mt-3 max-w-[65ch] leading-relaxed text-muted">{cinema.project.description}</p>
              </div>
              <div className="md:pt-7">
                <ToolBadges tools={cinema.project.tools} />
              </div>
            </div>
          </div>
        </Modal>
      )}
      </AnimatePresence>
    </section>
  )
}

import { useRef } from 'react'
import { Maximize2 } from 'lucide-react'
import { asset } from '../lib/asset.js'

// Hanya satu video yang boleh berbunyi pada satu waktu
const pauseOthers = (e) =>
  document.querySelectorAll('video').forEach((v) => v !== e.currentTarget && v.pause())

export function ToolBadges({ tools }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Tools">
      {tools.map((tool) => (
        <li key={tool} className="rounded-full border border-line px-3 py-1 text-sm text-muted">
          {tool}
        </li>
      ))}
    </ul>
  )
}

export default function ProjectCard({ project, onOpen }) {
  const video = useRef(null)

  const openCinema = () => {
    video.current.pause()
    onOpen(project, video.current.currentTime)
  }

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl bg-surface">
      <video
        ref={video}
        controls
        playsInline
        preload="metadata"
        poster={asset(project.poster)}
        src={asset(project.video)}
        onPlay={pauseOthers}
        aria-label={`Video: ${project.title}`}
        className="aspect-video w-full bg-black object-contain"
      />

      <div className="flex flex-1 flex-col p-5 sm:p-7">
        <p className="text-sm font-semibold text-amber">{project.categories.join(', ')}</p>
        <h3 className="mt-2 text-2xl leading-tight font-bold tracking-tight sm:text-[1.75rem]">{project.title}</h3>
        <p className="mt-3 mb-6 leading-relaxed text-muted">{project.description}</p>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-4">
          <ToolBadges tools={project.tools} />
          <button type="button" onClick={openCinema} className="btn-outline min-h-11 px-5 text-sm">
            <Maximize2 size={16} /> Cinema View
          </button>
        </div>
      </div>
    </article>
  )
}

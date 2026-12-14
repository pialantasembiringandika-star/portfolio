import { useRef, useState } from 'react'
import { Maximize2 } from 'lucide-react'
import { announcePlay } from '../lib/playback.js'
import DrivePlayer from './DrivePlayer.jsx'
import VideoPlayer from './VideoPlayer.jsx'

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

  const [index, setIndex] = useState(0)

  const openCinema = () => {
    announcePlay() // hentikan iframe Drive yang sedang berjalan
    video.current?.pause()
    onOpen(project, video.current?.currentTime ?? 0, index)
  }

  return (
    <article className="group/card flex h-full flex-col overflow-hidden rounded-2xl border border-transparent bg-surface transition-[translate,border-color,box-shadow] duration-500 hover:-translate-y-1.5 hover:border-lavender/50 hover:shadow-[0_18px_50px_-20px_rgb(155_123_255/.6)]">
      {project.drive ? (
        <DrivePlayer project={project} index={index} onIndex={setIndex} />
      ) : (
        <VideoPlayer ref={video} project={project} className="aspect-video" />
      )}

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

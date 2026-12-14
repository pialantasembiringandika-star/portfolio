import { useEffect, useId, useState } from 'react'
import { Play } from 'lucide-react'
import { asset } from '../lib/asset.js'
import { announcePlay, onOtherPlay } from '../lib/playback.js'

// Koleksi video Google Drive. Iframe baru dimuat setelah diklik supaya halaman tetap ringan.
export default function DrivePlayer({ project, index, onIndex, autoPlay = false }) {
  const self = useId()
  const [active, setActive] = useState(autoPlay)
  const [title, fileId] = project.drive[index]

  // Berhenti (iframe dilepas) saat video lain diputar
  useEffect(() => onOtherPlay(self, () => setActive(false)), [self])

  const play = () => {
    announcePlay(self)
    setActive(true)
  }

  return (
    <div>
      <div className="relative aspect-video overflow-hidden select-none bg-black" onContextMenu={(e) => e.preventDefault()}>
        {active ? (
          <>
            <iframe
              key={fileId}
              src={`https://drive.google.com/file/d/${fileId}/preview`}
              title={title}
              allow="autoplay; fullscreen"
              className="size-full border-0"
            />
            {/* menutup tombol "buka di Drive" milik pemutar Google */}
            <div aria-hidden="true" className="absolute top-0 right-0 size-16" />
          </>
        ) : (
          <button type="button" onClick={play} aria-label={`Putar ${title}`} className="size-full">
            {project.poster && (
              <img src={asset(project.poster)} alt="" loading="lazy" className="size-full object-contain transition-[scale] duration-700 group-hover/card:scale-[1.05]" />
            )}
            <span className="absolute inset-0 m-auto grid size-16 place-items-center rounded-full border border-lavender/50 bg-ink/70">
              <Play size={26} aria-hidden="true" />
            </span>
          </button>
        )}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-3 bottom-14 text-[0.7rem] font-medium tracking-wide text-white/55 [text-shadow:0_1px_3px_#000]"
        >
          FrameLab • Andika Pialanta
        </span>
      </div>

      <label className="flex items-center gap-3 border-b border-line px-4 py-3 text-sm text-muted">
        <span className="shrink-0">{project.drive.length} video</span>
        <select
          value={index}
          onChange={(e) => {
            onIndex(Number(e.target.value))
            play()
          }}
          className="min-h-11 w-full min-w-0 rounded-lg border border-line bg-ink px-3 text-paper"
        >
          {project.drive.map(([name, id], i) => (
            <option key={id} value={i}>
              {name}
            </option>
          ))}
        </select>
      </label>
    </div>
  )
}

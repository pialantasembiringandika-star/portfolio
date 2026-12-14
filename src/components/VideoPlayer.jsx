import { useImperativeHandle, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { asset } from '../lib/asset.js'
import { announcePlay } from '../lib/playback.js'

// Video dengan overlay Play/Pause, watermark, dan tanpa menu unduh.
// Ini hanya penghalang ringan: file MP4 tetap publik bagi yang tahu alamatnya.
export default function VideoPlayer({ ref, project, className, ...props }) {
  const video = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [started, setStarted] = useState(false)
  useImperativeHandle(ref, () => video.current, [])

  const toggle = () => (video.current.paused ? video.current.play() : video.current.pause())
  const Icon = playing ? Pause : Play

  return (
    <div className="relative overflow-hidden select-none" onContextMenu={(e) => e.preventDefault()}>
      <video
        ref={video}
        controls
        controlsList="nodownload noplaybackrate nofullscreen"
        disablePictureInPicture
        playsInline
        preload="metadata"
        poster={asset(project.poster)}
        src={asset(project.video)}
        onContextMenu={(e) => e.preventDefault()}
        onPlay={() => {
          // Hanya satu video yang boleh berbunyi pada satu waktu
          document.querySelectorAll('video').forEach((v) => v !== video.current && v.pause())
          announcePlay()
          setPlaying(true)
          setStarted(true)
        }}
        onPause={() => setPlaying(false)}
        aria-label={`Video: ${project.title}`}
        // zoom hanya pada poster, supaya kontrol video tidak ikut membesar saat diputar
        className={`block w-full bg-black object-contain transition-[scale] duration-700 ${started ? '' : 'group-hover/card:scale-[1.04]'} ${className}`}
        {...props}
      />

      {/* bottom-16 menyisakan ruang untuk bilah kontrol bawaan (seek dan volume) */}
      <button
        type="button"
        onClick={toggle}
        aria-label={`${playing ? 'Jeda' : 'Putar'} ${project.title}`}
        className="group absolute inset-x-0 top-0 bottom-16 grid place-items-center"
      >
        <span
          className={`grid size-16 place-items-center rounded-full border border-lavender/50 bg-ink/70 text-paper transition-opacity ${
            playing ? 'opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100' : ''
          }`}
        >
          <Icon size={26} aria-hidden="true" />
        </span>
      </button>

      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-3 bottom-16 text-[0.7rem] font-medium tracking-wide text-white/55 [text-shadow:0_1px_3px_#000]"
      >
        FrameLab • Andika Pialanta
      </span>
    </div>
  )
}

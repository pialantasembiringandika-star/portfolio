import { useSyncExternalStore } from 'react'
import { Volume2, VolumeX } from 'lucide-react'
import { isMuted, subscribeMuted, toggleMuted } from '../utils/portalAudio.js'

export default function SoundToggle({ className = '' }) {
  const muted = useSyncExternalStore(subscribeMuted, isMuted)
  const Icon = muted ? VolumeX : Volume2
  return (
    <button
      type="button"
      className={`grid size-12 place-items-center text-muted transition-colors hover:text-paper ${className}`}
      aria-label={muted ? 'Aktifkan suara' : 'Matikan suara'}
      title={muted ? 'Aktifkan suara' : 'Matikan suara'}
      onClick={toggleMuted}
    >
      <Icon className="size-5" />
    </button>
  )
}

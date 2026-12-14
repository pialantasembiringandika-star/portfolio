// Menjaga hanya satu pemutar (lokal maupun Drive) yang aktif
export const announcePlay = (id) => window.dispatchEvent(new CustomEvent('media-play', { detail: id }))

export function onOtherPlay(id, stop) {
  const handler = (e) => e.detail !== id && stop()
  window.addEventListener('media-play', handler)
  return () => window.removeEventListener('media-play', handler)
}

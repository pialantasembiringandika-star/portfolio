import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'

// Dialog layar penuh untuk Cinema View dan Lightbox.
// <dialog> bawaan browser sudah menangani tombol Esc dan fokus keyboard.
export default function Modal({ label, onClose, children }) {
  const ref = useRef(null)

  useEffect(() => {
    const dialog = ref.current
    dialog.showModal()
    return () => dialog.close()
  }, [])

  return (
    <dialog
      ref={ref}
      aria-label={label}
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none bg-ink text-paper"
    >
      <div
        className="flex min-h-full flex-col items-center justify-center px-4 py-20 sm:px-8"
        onClick={(e) => e.target === e.currentTarget && onClose()}
      >
        {children}
      </div>
      <button
        type="button"
        onClick={onClose}
        aria-label="Tutup"
        className="fixed top-4 right-4 grid size-12 place-items-center rounded-full border border-line bg-surface hover:border-lavender hover:text-lavender"
      >
        <X size={20} />
      </button>
    </dialog>
  )
}

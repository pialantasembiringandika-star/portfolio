import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { X } from 'lucide-react'
import { ease } from '../lib/motion.js'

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
    <motion.dialog
      ref={ref}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      aria-label={label}
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none bg-ink/85 text-paper backdrop-blur-xl"
    >
      <motion.div
        initial={{ scale: 0.92 }}
        animate={{ scale: 1 }}
        exit={{ scale: 0.92 }}
        transition={{ duration: 0.35, ease }}
        className="flex min-h-full flex-col items-center justify-center px-4 py-20 sm:px-8"
        onClick={(e) => e.target === e.currentTarget && onClose()}
      >
        {children}
      </motion.div>
      <button
        type="button"
        onClick={onClose}
        aria-label="Tutup"
        className="fixed top-4 right-4 grid size-12 place-items-center rounded-full border border-line bg-surface hover:border-lavender hover:text-lavender"
      >
        <X size={20} />
      </button>
    </motion.dialog>
  )
}

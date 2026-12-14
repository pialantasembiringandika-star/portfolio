import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, ImagePlus } from 'lucide-react'
import { collaborations } from '../data/portfolioData.js'
import { asset } from '../lib/asset.js'
import Modal from './Modal.jsx'
import { step as gap } from '../lib/motion.js'
import Reveal from './Reveal.jsx'

const photos = collaborations.filter((item) => item.image)
const emptySlots = collaborations.filter((item) => !item.image)

// Pola asimetris berulang: lebar, tinggi, tinggi, lebar
const isTall = (index) => index % 4 === 1 || index % 4 === 2

const arrowClass =
  'grid size-12 shrink-0 place-items-center rounded-full border border-line hover:border-lavender hover:text-lavender'

export default function Collaborations() {
  const [active, setActive] = useState(null)
  const photo = photos[active]
  const step = (by) => setActive((i) => (i + by + photos.length) % photos.length)

  return (
    <section id="collaborations" className="shell py-24 lg:py-36">
      <Reveal>
        <h2 className="section-title max-w-[16ch]">Behind The Scenes & Collaborations</h2>
      </Reveal>

      <div className="masonry-wrap mt-14">
        <div className="masonry space-y-10 md:space-y-0">
          {photos.map((item, index) => (
            <Reveal
              as="figure"
              key={item.name}
              delay={(index % 2) * gap}
              scale={0.94}
              className={`md:pb-10 ${isTall(index) ? 'tile-tall' : 'tile-wide'}`}
              inner="flex h-full flex-col"
            >
              <button
                type="button"
                onClick={() => setActive(index)}
                aria-label={`Perbesar foto bersama ${item.name}`}
                className={`holo group relative min-h-0 w-full overflow-hidden rounded-xl bg-surface transition-[translate,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-[0_18px_50px_-20px_rgb(129_140_248/.6)] md:aspect-auto md:flex-1 ${
                  isTall(index) ? 'aspect-[3/4]' : 'aspect-[4/3]'
                }`}
              >
                <img
                  src={asset(item.image)}
                  alt={`${item.name}. ${item.caption}`}
                  loading="lazy"
                  style={{ objectPosition: item.position }}
                  className="absolute inset-0 size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                />
              </button>
              <figcaption className="pt-4">
                <Reveal delay={gap}>
                  <span className="inline-block rounded-full bg-amber px-3 py-1 text-sm font-bold text-ink">
                    {item.name}
                  </span>
                </Reveal>
                <Reveal delay={2 * gap}>
                  <span className="mt-2.5 block font-semibold">{item.event}</span>
                </Reveal>
                <Reveal delay={3 * gap}>
                  <span className="mt-1 block text-[0.95rem] leading-relaxed text-muted">{item.caption}</span>
                </Reveal>
              </figcaption>
            </Reveal>
          ))}
        </div>
      </div>

      {emptySlots.length > 0 && (
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {emptySlots.map((_, index) => (
            <Reveal as="li" key={index} delay={index * gap} inner="h-full">
              <div className="flex h-full flex-col justify-between gap-5 sm:min-h-44 rounded-xl border border-dashed border-line p-5 text-sm leading-relaxed text-muted">
                <ImagePlus size={22} className="text-lavender" />
                <span>Slot Dokumentasi Tersedia — Tambahkan foto & caption di portfolioData.js</span>
              </div>
            </Reveal>
          ))}
        </ul>
      )}

      <AnimatePresence>
      {photo && (
        <Modal key="lightbox" label={`Foto bersama ${photo.name}`} onClose={() => setActive(null)}>
          <figure
            onKeyDown={(e) => {
              if (e.key === 'ArrowLeft') step(-1)
              if (e.key === 'ArrowRight') step(1)
            }}
            className="flex w-full max-w-6xl flex-col items-center"
          >
            <img
              src={asset(photo.image)}
              alt={`${photo.name}. ${photo.caption}`}
              className="h-[66dvh] w-full object-contain"
            />
            <figcaption className="mt-6 flex w-full max-w-2xl items-center justify-between gap-4">
              <button type="button" autoFocus onClick={() => step(-1)} aria-label="Foto sebelumnya" className={arrowClass}>
                <ChevronLeft />
              </button>
              <span className="text-center">
                <strong className="block font-display text-xl">{photo.name}</strong>
                <span className="mt-1 block text-sm text-amber">{photo.event}</span>
                <span className="mt-1 block text-sm leading-relaxed text-muted">{photo.caption}</span>
              </span>
              <button type="button" onClick={() => step(1)} aria-label="Foto berikutnya" className={arrowClass}>
                <ChevronRight />
              </button>
            </figcaption>
          </figure>
        </Modal>
      )}
      </AnimatePresence>
    </section>
  )
}

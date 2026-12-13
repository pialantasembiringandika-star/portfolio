import { useState } from 'react'
import { ArrowUpRight, Check, Copy, Mail, MessageCircle } from 'lucide-react'
import { contact } from '../data/portfolioData.js'
import Reveal from './Reveal.jsx'

export default function Contact() {
  const [copyStatus, setCopyStatus] = useState('Salin email')

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email)
      setCopyStatus('Email tersalin')
    } catch {
      setCopyStatus('Gagal menyalin')
    }
    setTimeout(() => setCopyStatus('Salin email'), 2000)
  }

  return (
    <section id="contact" className="bg-surface py-24 lg:py-36">
      <Reveal className="shell">
        <h2 className="max-w-[15ch] text-[clamp(2.5rem,7vw,6rem)] leading-[0.98] font-bold tracking-[-0.04em]">
          {contact.headline}
        </h2>
        <p className="mt-6 max-w-[56ch] text-lg leading-relaxed text-muted">{contact.text}</p>

        <p className="mt-12 font-display text-[clamp(1.05rem,3.2vw,2.5rem)] font-semibold tracking-tight break-words text-lavender">
          {contact.email}
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <a href={`mailto:${contact.email}`} className="btn-primary">
            <Mail size={18} /> Kirim Email
          </a>
          <button type="button" onClick={copyEmail} className="btn-outline" aria-live="polite">
            {copyStatus === 'Email tersalin' ? <Check size={18} /> : <Copy size={18} />} {copyStatus}
          </button>
          <a href={contact.whatsappUrl} target="_blank" rel="noreferrer" className="btn-outline">
            <MessageCircle size={18} /> WhatsApp {contact.whatsapp}
          </a>
        </div>

        <ul className="mt-16 grid border-t border-line sm:grid-cols-3 sm:gap-10">
          {contact.socials.map(({ name, url, icon: Icon }) => (
            <li key={name} className="border-b border-line sm:border-0">
              {url ? (
                <a
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 py-5 font-semibold hover:text-lavender"
                >
                  <Icon size={20} /> {name} <ArrowUpRight size={18} className="ml-auto" />
                </a>
              ) : (
                <span className="flex items-center gap-3 py-5 text-muted">
                  <Icon size={20} /> {name} <span className="ml-auto text-sm">Segera hadir</span>
                </span>
              )}
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  )
}

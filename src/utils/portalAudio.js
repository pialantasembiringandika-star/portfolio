import { asset } from '../lib/asset.js'

const KEY = 'portal-muted'
const listeners = new Set()
let ctx
let master
let custom // isi public/assets/portal-sfx.mp3, bila ada
let muted = false
try {
  muted = localStorage.getItem(KEY) === '1'
} catch {
  // penyimpanan diblokir browser: pilihan bisu hanya berlaku selama halaman terbuka
}

// Diunduh dan di-decode sejak awal supaya bunyi tidak tertunda saat layar ditap
if (typeof window !== 'undefined' && window.OfflineAudioContext) {
  fetch(asset('assets/portal-sfx.mp3'))
    .then((res) => (res.ok ? res.arrayBuffer() : null))
    .then((data) => data && new OfflineAudioContext(1, 1, 44100).decodeAudioData(data))
    .then((buffer) => {
      custom = buffer
    })
    .catch(() => {}) // tidak ada atau rusak: pakai suara sintesis
}

export const isMuted = () => muted

export function subscribeMuted(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function toggleMuted() {
  muted = !muted
  if (master) master.gain.value = muted ? 0 : 1
  try {
    localStorage.setItem(KEY, muted ? '1' : '0')
  } catch {
    // lihat catatan di atas
  }
  listeners.forEach((listener) => listener())
}

// Harus dipanggil langsung dari klik/tap/tombol, kalau tidak browser memblokirnya
export function playPortal() {
  const AudioContext = window.AudioContext || window.webkitAudioContext
  if (muted || !AudioContext) return
  if (!ctx) {
    ctx = new AudioContext()
    master = ctx.createGain()
    master.connect(ctx.destination)
  }
  ctx.resume()
  if (custom) {
    const source = ctx.createBufferSource()
    source.buffer = custom
    source.connect(master)
    source.start()
  } else {
    synthPortal(ctx, master)
  }
}

// Envelope: naik ke puncak lalu meredam sampai senyap
function envelope(ctx, out, start, peak, attack, end) {
  const gain = ctx.createGain()
  gain.gain.setValueAtTime(0.0001, start)
  gain.gain.exponentialRampToValueAtTime(peak, start + attack)
  gain.gain.exponentialRampToValueAtTime(0.0001, end)
  gain.connect(out)
  return gain
}

function tone(ctx, out, type, from, to, start, end) {
  const osc = ctx.createOscillator()
  osc.type = type
  osc.frequency.setValueAtTime(from, start)
  osc.frequency.exponentialRampToValueAtTime(to, start + 0.9)
  osc.connect(out)
  osc.start(start)
  osc.stop(end)
}

export function synthPortal(ctx, out) {
  const t = ctx.currentTime

  // Sub-bass riser + hum: low-pass ikut terbuka selagi portal membesar
  const lowpass = ctx.createBiquadFilter()
  lowpass.type = 'lowpass'
  lowpass.frequency.setValueAtTime(180, t)
  lowpass.frequency.exponentialRampToValueAtTime(900, t + 0.9)
  lowpass.connect(envelope(ctx, out, t, 0.4, 0.45, t + 1.5))
  tone(ctx, lowpass, 'sine', 55, 140, t, t + 1.5)
  // satu oktaf di atasnya supaya tetap terdengar di speaker HP/laptop kecil
  tone(ctx, lowpass, 'triangle', 110, 280, t, t + 1.5)

  // Whoosh: derau putih disapu band-pass, naik lalu turun
  const buffer = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * 1.1), ctx.sampleRate)
  const samples = buffer.getChannelData(0)
  for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1
  const noise = ctx.createBufferSource()
  noise.buffer = buffer
  const band = ctx.createBiquadFilter()
  band.type = 'bandpass'
  band.Q.value = 0.9
  band.frequency.setValueAtTime(300, t)
  band.frequency.exponentialRampToValueAtTime(5000, t + 0.65)
  band.frequency.exponentialRampToValueAtTime(1200, t + 1.1)
  noise.connect(band)
  band.connect(envelope(ctx, out, t, 0.35, 0.55, t + 1.1))
  noise.start(t)

  // Shimmer: harmoni tipis yang masuk bergantian
  ;[1318.5, 1975.5, 2637].forEach((freq, i) => {
    const start = t + 0.25 + i * 0.09
    tone(ctx, envelope(ctx, out, start, 0.045, 0.12, t + 1.6), 'sine', freq, freq * 1.01, start, t + 1.6)
  })
}

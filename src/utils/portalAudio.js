import { asset } from '../lib/asset.js'

const KEY = 'portal-muted'
const listeners = new Set()
let ctx
let master
let muted = false
try {
  muted = localStorage.getItem(KEY) === '1'
} catch {
  // penyimpanan diblokir browser: pilihan bisu hanya berlaku selama halaman terbuka
}

// Diunduh dan di-decode sejak awal; hasilnya undefined bila file tidak ada atau rusak
const custom =
  typeof window !== 'undefined' && window.OfflineAudioContext
    ? fetch(asset('assets/portal-sfx.mp3'))
        .then((res) => (res.ok ? res.arrayBuffer() : null))
        .then((data) => (data ? new OfflineAudioContext(1, 1, 44100).decodeAudioData(data) : undefined))
        .catch(() => undefined)
    : Promise.resolve(undefined)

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

const GESTURES = ['pointerdown', 'pointerup', 'keydown']

function context() {
  const AudioContext = window.AudioContext || window.webkitAudioContext
  if (ctx || !AudioContext) return ctx
  ctx = new AudioContext()
  master = ctx.createGain()
  master.gain.value = muted ? 0 : 1
  master.connect(ctx.destination)
  // Autoplay ditahan browser: interaksi pertama di mana pun membuka kuncinya, tanpa tombol
  const unlock = () =>
    ctx.resume().then(() => GESTURES.forEach((type) => window.removeEventListener(type, unlock, true)))
  GESTURES.forEach((type) => window.addEventListener(type, unlock, true))
  return ctx
}

// Menjalankan play(buffer, detikTerlewat) begitu audio diizinkan. Mengembalikan pembatalnya
function whenAllowed(play) {
  if (!context()) return () => {}
  const asked = performance.now()
  let cancelled = false
  Promise.all([custom, ctx.resume()])
    .then(([buffer]) => {
      if (!cancelled) play(buffer, (performance.now() - asked) / 1000)
    })
    .catch(() => {})
  return () => {
    cancelled = true
  }
}

// Sejak portal mulai berputar. File kustom mencakup seluruh intro
export function playIntro(countSeconds) {
  return whenAllowed((buffer, elapsed) => {
    if (buffer) {
      if (elapsed >= buffer.duration) return
      const source = ctx.createBufferSource()
      source.buffer = buffer
      source.connect(master)
      source.start(0, elapsed)
    } else if (countSeconds - elapsed > 0.3) {
      synthRiser(ctx, master, countSeconds - elapsed)
    }
  })
}

// Saat menembus portal. Kalau audio baru terbuka jauh sesudahnya, tidak dibunyikan lagi
export function playDive() {
  return whenAllowed((buffer, elapsed) => {
    if (!buffer && elapsed < 0.5) synthWhoosh(ctx, master)
  })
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

function tone(ctx, out, type, from, to, start, end, glide = 0.9) {
  const osc = ctx.createOscillator()
  osc.type = type
  osc.frequency.setValueAtTime(from, start)
  osc.frequency.exponentialRampToValueAtTime(to, start + glide)
  osc.connect(out)
  osc.start(start)
  osc.stop(end)
}

// Riser + hum selama putaran 00-100%: low-pass ikut terbuka selagi nada naik
export function synthRiser(ctx, out, duration, t = ctx.currentTime) {
  const end = t + duration + 0.45
  const lowpass = ctx.createBiquadFilter()
  lowpass.type = 'lowpass'
  lowpass.frequency.setValueAtTime(180, t)
  lowpass.frequency.exponentialRampToValueAtTime(900, t + duration)
  lowpass.connect(envelope(ctx, out, t, 0.3, duration, end))
  tone(ctx, lowpass, 'sine', 55, 140, t, end, duration)
  // satu oktaf di atasnya supaya tetap terdengar di speaker HP/laptop kecil
  tone(ctx, lowpass, 'triangle', 110, 280, t, end, duration)
}

export function synthWhoosh(ctx, out, t = ctx.currentTime) {
  // Bass drop
  tone(ctx, envelope(ctx, out, t, 0.3, 0.08, t + 0.9), 'sine', 140, 45, t, t + 0.9, 0.7)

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
  band.frequency.exponentialRampToValueAtTime(5000, t + 0.5)
  band.frequency.exponentialRampToValueAtTime(1200, t + 1.1)
  noise.connect(band)
  band.connect(envelope(ctx, out, t, 0.35, 0.3, t + 1.1))
  noise.start(t)

  // Shimmer: harmoni tipis yang masuk bergantian
  ;[1318.5, 1975.5, 2637].forEach((freq, i) => {
    const start = t + 0.1 + i * 0.09
    tone(ctx, envelope(ctx, out, start, 0.045, 0.12, t + 1.3), 'sine', freq, freq * 1.01, start, t + 1.3)
  })
}

import { AfterEffects, Audition, CapCut, DaVinciResolve, Photoshop, PremierePro } from '../components/AppIcons.jsx'
// ============================================================
// PUSAT SELURUH KONTEN WEBSITE. Edit teks, foto, dan video di sini.
// Path aset dihitung dari folder public/, tanpa garis miring di depan.
// ============================================================
import {
  Aperture,
  Box,
  Camera,
  Clapperboard,
  Film,
  Layers,
  Music2,
  Play,
  Smartphone,
  Video,
} from 'lucide-react'

export const navigation = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Collaborations', href: '#collaborations' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

export const profile = {
  name: 'ANDIKA PIALANTA SEMBIRING',
  fullName: 'Andika Pialanta Sembiring',
  shortName: 'Andika Pialanta',
  monogram: 'APS',
  title: 'Video Editor | Videographer | Content Creator',
  tagline: 'Turning Ideas Into Visual Stories.',
  intro:
    'Kreator visual dengan latar belakang pendidikan Televisi dan Film di Institut Seni Indonesia Padang Panjang. Berpengalaman dalam video editing, videografi, produksi konten digital, operasional TikTok Live, teaser production, serta visual storytelling.',
  photo: 'assets/profile/profil_andika.jpg',
  cv: 'assets/CV_Andika_Pialanta_Sembiring.pdf',
}

export const about = {
  paragraphs: [
    'Saya adalah seorang kreator visual dengan latar belakang pendidikan Televisi dan Film di Institut Seni Indonesia Padang Panjang yang memiliki pengalaman dalam produksi video, video editing, videografi, serta pembuatan konten digital.',
    'Saya memiliki ketertarikan dalam mengembangkan ide menjadi karya visual yang komunikatif, menarik, dan memiliki storytelling yang kuat. Terbiasa bekerja dengan kebutuhan konten media sosial, video promosi, teaser, hingga konten edukasi.',
    'Saya terus mengembangkan kemampuan dalam bidang visual storytelling, motion graphics, dan post-production untuk menghasilkan karya yang kreatif dan sesuai dengan kebutuhan audiens maupun brand.',
  ],
  focus: [
    'Video Editing',
    'Videography',
    'Cinematography',
    'Visual Storytelling',
    'Content Production',
    'Motion Graphics',
    'Post-production',
  ],
}

// Item pertama selalu menampilkan semua proyek
export const projectFilters = [
  'Semua',
  'Video Editing',
  'Videography',
  'Social Media Content',
  'Teaser Production',
  'FrameLab — Film Education',
]

// Contoh satu proyek:
// {
//   id: 'nama-unik',
//   title: 'Judul Proyek',
//   categories: ['Video Editing'],            // harus sama dengan nama di projectFilters
//   description: 'Deskripsi singkat.',
//   tools: ['Adobe Premiere Pro'],
//   video: 'assets/videos/nama-unik.mp4',
//   poster: 'assets/thumbnails/nama-unik.jpg',
// },
export const projects = [
  {
    id: 'efek-kuleshov',
    title: 'Efek Kuleshov',
    categories: ['FrameLab — Film Education', 'Social Media Content'],
    description:
      'Video vertikal FrameLab yang menjelaskan bagaimana urutan gambar mengubah makna ekspresi yang sama, lewat animasi 3D voxel.',
    tools: ['3D Voxel Animation', 'Motion Graphics', 'Sound Design'],
    video: 'assets/videos/efek-kuleshov.mp4',
    poster: 'assets/thumbnails/efek-kuleshov.jpg',
  },
  {
    id: 'karakter-lewat-tindakan',
    title: 'Mengenal Karakter Lewat Tindakan',
    categories: ['FrameLab — Film Education', 'Social Media Content'],
    description:
      'Cerita pendek tanpa dialog tokoh: Raka menolong anak anjing di tengah hujan, contoh karakter yang dikenali lewat pilihannya.',
    tools: ['3D Voxel Animation', 'Visual Storytelling', 'Sound Design'],
    video: 'assets/videos/karakter-lewat-tindakan.mp4',
    poster: 'assets/thumbnails/karakter-lewat-tindakan.jpg',
  },
  {
    id: '7-teknik-sinematografi',
    title: '7 Teknik Sinematografi (Cuplikan)',
    categories: ['FrameLab — Film Education', 'Video Editing'],
    description:
      'Cuplikan video panjang FrameLab tentang teknik sinematografi yang memengaruhi perasaan penonton, dengan contoh visual 3D voxel.',
    tools: ['3D Voxel Animation', 'Motion Graphics', 'Video Editing'],
    video: 'assets/videos/7-teknik-sinematografi.mp4',
    poster: 'assets/thumbnails/7-teknik-sinematografi.jpg',
  },
]

export const experiences = [
  {
    role: 'TikTok Live Operator, Videographer & Video Editor',
    context: 'Kolaborasi dengan kreator TikTok noviiitann',
    tasks: [
      'Mengoperasikan TikTok Live.',
      'Mengambil footage video.',
      'Editing konten.',
      'Membuat teaser.',
      'Menyiapkan materi visual untuk media sosial.',
    ],
  },
  {
    role: 'Founder & Video Creator — FrameLab',
    context: '',
    tasks: [
      'Mengembangkan identitas visual.',
      'Mengembangkan konsep dan naskah.',
      'Storyboard dan visual direction.',
      'Produksi animasi 3D voxel.',
      'Video editing dan post-production.',
      'Memproduksi konten pendek dan panjang.',
    ],
  },
]

export const education = {
  school: 'Institut Seni Indonesia Padang Panjang',
  program: 'Program Studi Televisi dan Film',
}

// Slot dengan image kosong tampil sebagai "Slot Dokumentasi Tersedia".
// Untuk mengisi: simpan foto di public/assets/collaborations/, lalu isi semua kolom.
// position mengatur bagian foto yang terlihat (kiri-kanan, atas-bawah).
export const collaborations = [
  {
    name: 'Helmy Yahya',
    event: 'Studio Podcast / Talkshow',
    caption: 'Dokumentasi pertemuan dan diskusi bersama Helmy Yahya di area studio produksi.',
    image: 'assets/collaborations/helmy-yahya.jpg',
    position: '50% 80%',
  },
  {
    name: 'H. Deddy Mizwar',
    event: 'Acara & Silaturahmi Industri Kreatif',
    caption: 'Momen pertemuan dan dokumentasi bersama aktor sekaligus sineas senior H. Deddy Mizwar.',
    image: 'assets/collaborations/deddy-mizwar.jpg',
    position: '50% 45%',
  },
  {
    name: 'H. Rhoma Irama',
    event: 'Dokumentasi Kunjungan / Lokasi Produksi',
    caption: 'Dokumentasi pertemuan bersama musisi dan tokoh perfilman legendaris H. Rhoma Irama.',
    image: 'assets/collaborations/rhoma-irama.jpg',
    position: '50% 40%',
  },
  {
    name: 'Koh Dondy Tan & Deryansha (Kasisolusi)',
    event: 'Studio Kasisolusi',
    caption: 'Dokumentasi pertemuan bersama Koh Dondy Tan dan Deryansha di studio Kasisolusi.',
    image: 'assets/collaborations/dondy-tan-deryansha.jpg',
    position: '50% 50%',
  },
  { name: '', event: '', caption: '', image: '', position: '50% 50%' },
  { name: '', event: '', caption: '', image: '', position: '50% 50%' },
  { name: '', event: '', caption: '', image: '', position: '50% 50%' },
  { name: '', event: '', caption: '', image: '', position: '50% 50%' },
]

export const skills = [
  { name: 'Adobe Premiere Pro', icon: PremierePro },
  { name: 'Adobe After Effects', icon: AfterEffects },
  { name: 'Adobe Photoshop', icon: Photoshop },
  { name: 'Adobe Audition', icon: Audition },
  { name: 'DaVinci Resolve', icon: DaVinciResolve },
  { name: 'CapCut', icon: CapCut },
  { name: 'Videography', icon: Video },
  { name: 'Visual Storytelling', icon: Clapperboard },
  { name: 'Cinematography', icon: Aperture },
  { name: 'Motion Graphics', icon: Layers },
  { name: 'Content Production', icon: Smartphone },
  { name: 'Basic 3D Animation', icon: Box },
]

export const contact = {
  headline: 'Punya ide? Mari jadikan cerita visual.',
  text: 'Terbuka untuk kerja sama video editing, videografi, teaser, dan konten media sosial. Ceritakan kebutuhan Anda lewat email atau WhatsApp.',
  email: 'sembiringandikapialanta@gmail.com',
  whatsapp: '083821873087',
  whatsappUrl: 'https://wa.me/6283821873087',
  // Isi url agar tautan aktif, misalnya 'https://www.youtube.com/@nama-kanal'
  socials: [
    { name: 'YouTube (FrameLab)', url: '', icon: Play },
    { name: 'Instagram', url: '', icon: Camera },
    { name: 'TikTok', url: '', icon: Music2 },
  ],
}

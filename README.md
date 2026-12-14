# Portofolio Andika Pialanta Sembiring

React, Vite, Tailwind CSS, Lucide, dan Framer Motion.
Situs: https://pialantasembiringandika-star.github.io/portfolio/

## Menjalankan di komputer

```
npm install
npm run dev
```

## Mengubah isi

| Yang diubah | File |
| --- | --- |
| Semua teks, proyek, foto, skill, kontak, tautan sosial | `src/data/portfolioData.js` |
| Warna dan font | `src/index.css` (bagian `@theme`) |
| Foto profil | `public/assets/profile/profil_andika.jpg` |
| Foto kolaborasi | `public/assets/collaborations/` |
| Video dan thumbnail | `public/assets/videos/` dan `public/assets/thumbnails/` |
| CV | `scripts/buat_cv.py`, lalu jalankan ulang |

## Menambah video

1. Jalankan `python scripts/kompres_video.py "D:/video asli.mp4" nama-proyek` (perlu ffmpeg).
2. Tambahkan proyek di `projects` pada `src/data/portfolioData.js`. Contohnya ada di file tersebut.

Skrip foto dan CV memerlukan `pip install pillow reportlab`.

## Menerbitkan perubahan

```
git add .
git commit -m "Perbarui konten"
git push
```

GitHub Actions membangun dan menerbitkan situs otomatis, biasanya dalam beberapa menit.

## Deploy ke Vercel (cadangan)

Di https://vercel.com/new pilih **Import** repo `portfolio`, biarkan semua pengaturan bawaan (Vite terdeteksi otomatis), lalu **Deploy**. `vite.config.js` otomatis memakai base `/` di Vercel. Kalau Vercel menjadi alamat utama, ganti `og:url` dan `og:image` di `index.html`.

## Video Google Drive

Koleksi di `projects` yang punya kolom `drive` diputar lewat embed Google Drive, format `["judul", "ID berkas"]`. Berkasnya harus tetap dibagikan sebagai **Siapa saja yang memiliki link**. Untuk menyembunyikan video, hapus barisnya.

## Suara portal

Bunyi portal dibuat dengan Web Audio API (`src/utils/portalAudio.js`). Untuk memakai suara sendiri, taruh file di `public/assets/portal-sfx.mp3` lalu build ulang (satu file untuk putaran sekaligus transisi masuk). Browser yang menahan autoplay baru membunyikannya setelah ada interaksi.

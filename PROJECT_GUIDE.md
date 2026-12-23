# Panduan Proyek & Konteks AI — Website STDI (`stdi-fe`)

Dokumen ini berisi panduan lengkap arsitektur, sistem desain, struktur data, dan aturan teknis website resmi **Saṅgha Theravāda Dhammayut Indonesia (STDI)** agar AI atau developer lain dapat langsung melanjutkan pengembangan dengan aman dan konsisten.

---

## 1. Informasi Proyek & Deployment

- **Organisasi**: Saṅgha Theravāda Dhammayut Indonesia (STDI)
- **URL Live**: `https://stdi.pannasikkha.com`
- **Repository GitHub**: `https://github.com/cpsofficial-bot/stdi.git` (branch utama: `main`)
- **Hosting**: Vercel (auto-deploy otomatis ~1–2 menit setiap kali ada `git push origin main`)
- **Kontak Resmi**:
  - Call Center STDI: `+62 822-7785-8188` (`https://wa.me/6282277858188`)
  - Instagram: `@stdi.id` (`https://www.instagram.com/stdi.id/`)

### Tech Stack
- **Next.js `16.4.3`** (App Router) + **React `19`** + **TypeScript `5.7.3`**
- **Styling**: CSS murni di `app/globals.css` (**tidak menggunakan Tailwind CSS**) + beberapa inline styles
- **Font**: `Plus Jakarta Sans` (`--font-sans`) & `Playfair Display` (`--font-serif`) via `next/font/google`
- **Ikon**: `lucide-react`
- **Peta 3D**: MapLibre GL JS `4.7.1` (dimuat via CDN `unpkg.com`) + **OpenFreeMap Liberty** (`https://tiles.openfreemap.org/styles/liberty`, gratis tanpa API key)
- **Analitik**: `@vercel/analytics`

---

## 2. Sistem Desain & Identitas Visual

Gaya visual website ini memadukan **animasi halus & modern ala M+**, **kemudahan & keramahan ala Headspace**, serta **perpaduan Batik Nusantara (Kawung) dan Ornamen Thailand (Lai Kanok / Prajamyam)** mengikuti palet warna asli `assets/logo-stdi.png`:

| Peran | Hex / Nilai | Keterangan |
| :--- | :--- | :--- |
| Latar utama (Warm Ivory) | `#fcf8f0` | `--background` |
| Teks utama (Deep Sogan) | `#2b180a` / `#3d1c06` | `--foreground` / judul |
| Warna primer (Cokelat Sogan) | `#5a2d0c` | `--primary` |
| Aksen utama (Jingga Saffron) | `#e87717` / `#d96d12` | `--accent` / italic heading |
| Aksen emas (Emas Dhamma) | `#f5b316` / `#f8bc26` | `--gold` / badge & tombol CTA |
| Permukaan lembut (Sand) | `#f5ede0` / `#f4ece0` | `--muted` |
| Border hangat | `#eadbc8` | `--border` |

### Aturan Konsistensi Visual
- **Jangan gunakan palet hijau/teal lama** (`#355842`, `#354b3c`, `#043b3b`, `#e6f2f1`) — itu sisa template lama yang sudah dibersihkan.
- **Jangan gunakan nama lama** *"Vihara Bodhi Karuna"* atau alamat dummy *"Jl. Kebajikan No. 8"*.
- Pertahankan animasi halus (`cubic-bezier(0.22, 1, 0.36, 1)`) dan tetap hormati `prefers-reduced-motion`.

---

## 3. Peta File & Arsitektur

### Halaman (`app/`)
- `app/layout.tsx` — Root layout, Google Fonts, SEO metadata, Open Graph, Twitter Card, dan JSON-LD `Organization`.
- `app/globals.css` — Seluruh stylesheet global (urutan bawah menimpa aturan atas; berhati-hati dengan spesifisitas CSS).
- `app/page.tsx` — **Beranda**:
  1. Highlight Utama: **Peta 3D Interaktif Persebaran Vihara STDI** (`IndonesiaViharaMap`) + statistik Vihara, Sangha, & Umat.
  2. `01 / Berita & Ringkasan Kegiatan`: Hero Carousel + 3 kartu agenda terbaru.
  3. `02 / Jelajahi STDI`: Bento Grid 4 kartu (Jejaring Vihara, Para Pembimbing, Reels, Profil STDI).
  4. `03 / Para Pembimbing`: Cuplikan 4 profil Mahathera.
  5. `04 / Sampai Jumpa`: CTA WhatsApp Call Center STDI + Direktori Vihara.
- `app/vihara/page.tsx` — Direktori **60 Vihara & Cetiya** binaan STDI dengan filter dropdown pencarian (Kota & Kepala Vihara), pencarian kata kunci, paginasi (12/halaman), dan link WhatsApp multi-nomor.
- `app/sangha/page.tsx` & `app/sangha/[id]/page.tsx` — Direktori **43 Bhikkhu** (filter *Mahathera / Thera / Majjhima / Navaka*, paginasi tersimpan di URL `?page=` & `sessionStorage`) dan halaman detail (Upasampada, Pabbajja, Domisili, potret full-height sejajar Domisili).
- `app/agenda/page.tsx` & `app/agenda/[slug]/page.tsx` — **Kalender 2027** penuh (Hari Besar Buddha, Masa Kathina, Uposatha Thailand พ.ศ. 2570, Libur Nasional & Cuti Bersama SKB 3 Menteri 2027 — tanpa acara khusus CPS), diikuti **Ringkasan Hari Besar Agama Buddha** bernomor urut (`01`–`09`) dengan pencarian & filter, serta halaman detail acara kaya fitur (poster penuh, tombol Google Form, Google Maps, kegiatan, persyaratan, dana sukarela, dan kontak WA).
- `app/reels/page.tsx` — Halaman Reels Instagram `@stdi.id` dengan frame vertikal khusus STDI (tanpa scrollbar internal) + daftar playlist.
- `app/tentang/page.tsx` — Visi, misi, nilai, dan struktur pelayanan STDI.
- `app/robots.ts` & `app/sitemap.ts` — Technical SEO (`robots.txt` dan `sitemap.xml` dinamis untuk semua halaman statis + 43 Sangha + seluruh Agenda).

### Komponen (`components/`)
- `components/site-chrome.tsx` — `SiteHeader` (logo STDI, navigasi, CTA WhatsApp Call Center) & `SiteFooter`.
- `components/indonesia-vihara-map.tsx` — Peta 3D MapLibre full-bleed (seamless dengan halaman), terkunci di batas Indonesia (`INDONESIA_BOUNDS`), `cooperativeGestures: true`, custom vertical zoom slider, auto zoom-out menampilkan semua vihara, kotak pencarian nama vihara, dan dropdown wilayah terkelompok per kawasan di sisi kanan.
- `components/event-calendar.tsx` — Kalender 2027 interaktif 2 kolom dengan tinggi konsisten (6 baris penuh / 42 sel) dan scroll internal pada daftar hari penting.
- `components/buddhist-holidays-summary.tsx` — Ringkasan hari besar & program STDI bernomor urut (`01`–`09`) dengan pencarian & filter kategori.
- `components/hero-carousel.tsx` — Carousel acara utama (*infinite scroll*, *auto-play*, *pause on hover*).
- `components/sangha-directory.tsx` — Direktori Sangha dengan persistensi `page` & `level` di URL + `sessionStorage`.
- `components/portrait-media.tsx` — Komponen foto Bhikkhu dengan *fallback* inisial.
- `components/reels-feed.tsx` — Player Reels dengan phone bezel STDI (`scrolling="no"`) & playlist selector.
- `components/cultural-ornaments.tsx` — SVG ringan `BatikKawungPattern`, `ThaiKanokDivider`, dan `ThaiCornerOrnament`.
- `components/reveal.tsx` — Wrapper animasi *scroll-reveal* berbasis `IntersectionObserver`.

### Data & Aset (`lib/` & `public/`)
- `lib/vihara-data.ts` — Sumber data utama: `stddiStats` (`umatCountLabel: "15.000+"`), `stdiContact`, `events` (9 item: Pabbajjā XVI + 8 Hari Besar Buddha 2027), `sangha` (43 Bhikkhu), `viharaList` (60 Vihara aktif; id 60 *Cetiya Anathapindika* sengaja di-comment).
- `lib/vihara-coordinates.ts` — Koordinat `[latitude, longitude]` nyata untuk seluruh 60 vihara (berdasarkan `id`).
- `lib/calendar-2027.ts` — Data lengkap Libur Nasional, Cuti Bersama, Hari Besar Buddha, Masa Kathina (`2027-10-16` s.d. `2027-11-13`), dan Uposatha Thailand 2027.
- `public/images/sangha/` — 43 foto potret Bhikkhu resolusi tinggi (`1–8.jpeg`: `864×1152`, `9–41.jpeg`, `42.png`, `43.jpeg`: `1086×1448`), diekspor lewat `public/images/sangha/index.js`.
- `public/images/events/` — Poster resmi `pabbajja-xvi-2026.jpg` + 8 ilustrasi 16:9 Hari Besar Buddha 2027 (`*.png`).

---

## 4. Cara Cepat Mengubah Konten

1. **Menambah / Mengubah Vihara**:
   - Edit `viharaList` di `lib/vihara-data.ts`.
   - Tambahkan/perbarui koordinat `[lat, lon]` sesuai `id`-nya di `lib/vihara-coordinates.ts` agar muncul akurat di peta 3D.
2. **Menambah Event / Program Baru**:
   - Simpan poster/ilustrasi ke `public/images/events/`.
   - Tambahkan objek baru di urutan paling atas array `events` di `lib/vihara-data.ts` (gunakan `isPoster: true` jika memakai poster vertikal agar tidak terpotong). Field opsional `registrationUrl`, `mapsUrl`, `activities`, `requirements`, `donation`, dan `contacts` otomatis dirender rapi di `/agenda/[slug]`.
3. **Mengubah Angka Jumlah Umat atau Kontak Call Center**:
   - Edit `stddiStats.umatCountLabel` atau `stdiContact` di bagian atas `lib/vihara-data.ts`.
4. **Menambah Reels Instagram**:
   - Tambahkan ID Reel (bagian setelah `/reel/` pada URL IG) ke array `reels` di `components/reels-feed.tsx`.
5. **Verifikasi Google Search Console**:
   - Jika pemilik situs memberikan kode `google-site-verification`, tambahkan `verification: { google: "KODE_VERIFIKASI" }` ke `metadata` di `app/layout.tsx`.

---

## 5. Aturan Penting & Hal yang Harus Dihindari (*Gotchas*)

1. **JANGAN mengubah `package.json` tanpa memperbarui `pnpm-lock.yaml`**:
   - Lingkungan lokal saat ini tidak memiliki `node_modules` / `pnpm`, sedangkan Vercel menjalankan `pnpm install --frozen-lockfile`. Menambah dependency baru ke `package.json` tanpa memperbarui `pnpm-lock.yaml` akan menyebabkan build Vercel gagal.
   - Jika butuh library eksternal ringan di sisi klien, pertimbangkan CDN loader atau pastikan `pnpm-lock.yaml` ikut diperbarui.
2. **Peta 3D (MapLibre + OpenFreeMap)**:
   - Jangan ganti basemap ke `basemaps.cartocdn.com` karena CARTO sekarang menampilkan watermark `API KEY REQUIRED`. Pertahankan `https://tiles.openfreemap.org/styles/liberty`.
3. **JANGAN commit file non-website di root folder**:
   - Di root lokal terdapat file untracked `daftar_transaksi.xlsx` milik user — jangan pernah `git add .`, selalu `git add` file website secara spesifik.
4. **Auto-Push ke GitHub**:
   - Pemilik website meminta setiap perubahan yang sudah selesai langsung di-commit dan di-push ke `origin main` agar langsung ter-deploy di Vercel.
5. **Pembuatan Gambar (Opsional di Laptop Lokal Windows)**:
   - Jika perlu membuat/mengedit gambar secara lokal, tersedia **Codex CLI** di `%LOCALAPPDATA%\OpenAI\Codex\bin\<hash>\codex.exe` (sudah login ChatGPT). Kirim prompt lewat stdin (`$prompt | & codex exec --sandbox read-only -i "<ref>" -`) dan ambil hasil gambar terbaru secara rekursif dari `%USERPROFILE%\.codex\generated_images\`.

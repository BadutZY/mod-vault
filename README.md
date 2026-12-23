<div align="center">

<img src="public/icons/icon-512.png" height="100" alt="Logo BadutZY Mod Vault">

# BadutZY Mod Vault

**Galeri mod Minecraft buatan BadutZY dengan desain monokrom bernuansa blok, animasi, dan tema gelap atau terang**

[![Status](https://img.shields.io/badge/Status-Active-brightgreen?style=for-the-badge)]()
[![Platform](https://img.shields.io/badge/Platform-Web-0078D6?style=for-the-badge)]()
[![Framework](https://img.shields.io/badge/Framework-Next.js%2015-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)]()
[![Frontend](https://img.shields.io/badge/Frontend-React%2019-61DAFB?style=for-the-badge&logo=react&logoColor=white)]()
[![Language](https://img.shields.io/badge/Language-JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)]()
[![Animation](https://img.shields.io/badge/Animation-Motion-000000?style=for-the-badge&logo=framer&logoColor=white)]()
[![Hosting](https://img.shields.io/badge/Hosting-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)]()

[Tentang](#tentang) &nbsp;|&nbsp; [Fitur](#fitur-utama) &nbsp;|&nbsp; [Memulai](#memulai) &nbsp;|&nbsp; [Mengganti Konten](#mengganti-konten)

</div>

<hr>

## Daftar Isi

1. [Tentang](#tentang)
2. [Memulai](#memulai)
3. [Skrip yang Tersedia](#skrip-yang-tersedia)
4. [Struktur Proyek](#struktur-proyek)
5. [Halaman Situs](#halaman-situs)
6. [Fitur Utama](#fitur-utama)
7. [Mengganti Konten](#mengganti-konten)
8. [SEO dan Metadata](#seo-dan-metadata)
9. [Teknologi](#teknologi)
10. [Deployment](#deployment)
11. [Kredit](#kredit)
12. [Kontak](#kontak)
13. [Lisensi](#lisensi)

<hr>

## Tentang

Mod Vault mengumpulkan semua mod Minecraft buatan BadutZY (Rizky Maulana Putra) di satu tempat, tersedia di [modvault.rizkymp.my.id](https://modvault.rizkymp.my.id).

Data mod berasal dari tiga sumber: Modrinth, CurseForge, dan mod lokal yang belum dirilis (`data/local-mods.json`). Mod yang sama di Modrinth dan CurseForge digabung menjadi satu kartu. Data dari API diperbarui setiap 15 menit. Bila salah satu sumber gagal, mod dari sumber lain tetap tampil disertai pesan peringatan.

<hr>

## Memulai

### Prasyarat

1. Node.js v18.18 atau lebih baru
2. npm atau pnpm
3. API key CurseForge (untuk memuat mod dari CurseForge)

### Instalasi

```bash
git clone <url_repositori> mod_vault
cd mod_vault

npm install      # atau: pnpm install
```

### Variabel Lingkungan

Salin `.env.example` menjadi `.env.local`, lalu isi:

| Variabel | Wajib | Keterangan |
|---|---|---|
| `CURSEFORGE_API_KEY` | Ya, untuk CurseForge | Di `.env.local`, tulis karakter `$` sebagai `\$` |
| `CURSEFORGE_AUTHOR_ID` | Tidak | Isi bila mod CurseForge tidak terdeteksi otomatis |

### Menjalankan Server Pengembangan

```bash
npm run dev
```

Website tersedia di [http://localhost:3000](http://localhost:3000).

### Build Produksi

```bash
npm run build
npm start
```

<hr>

## Skrip yang Tersedia

| Skrip | Deskripsi |
|---|---|
| `npm run dev` | Menjalankan server pengembangan |
| `npm run build` | Membangun website untuk produksi |
| `npm start` | Menyajikan hasil build produksi |

<hr>

## Struktur Proyek

```
mod_vault/
    app/                   Halaman (App Router) dan CSS
        layout.js          Layout utama, metadata, dan font
        template.js        Transisi antar halaman
        page.js            Halaman utama
        mod/[slug]/        Halaman detail mod
        manifest.js        Manifest web app
        not-found.js       Halaman 404
    components/            Komponen antarmuka (Vault, ModTabs, Sidebar, Lightbox, dan lainnya)
    data/
        local-mods.json    Daftar mod lokal
    lib/
        mods.js            Mengambil dan menggabungkan daftar mod
        detail.js          Deskripsi, galeri, dan versi tiap mod
        versions.js        Meringkas daftar versi Minecraft
        site.js            Semua tautan luar
    public/
        icons/             Ikon web app
        mods/
            files/         File jar mod lokal
            fotos/         Gambar ikon mod lokal
            gallery/       Screenshot per mod
            deskripsi/     Deskripsi mod dalam Markdown
    next.config.mjs
    package.json
```

<hr>

## Halaman Situs

| Halaman | Alamat | Isi |
|---|---|---|
| Vault | `/` | Total mod dan unduhan, blok yang bisa ditambang, filter, dan daftar mod |
| Detail mod | `/mod/[slug]` | Deskripsi, galeri, daftar versi, kompatibilitas, dan tautan |
| 404 | halaman tidak ditemukan | Pesan peti kosong dan tombol kembali ke Vault |

<hr>

## Fitur Utama

| Fitur | Deskripsi |
|---|---|
| Gabungan Tiga Sumber | Modrinth, CurseForge, dan mod lokal dalam satu daftar |
| Pencarian dan Filter | Cari nama mod, filter loader (Fabric, Forge, NeoForge, Quilt) dan sumber |
| Mod Acak | Satu tombol untuk membuka mod secara acak |
| Filter Versi | Saring versi berdasarkan channel, versi game, dan platform |
| Galeri Lightbox | Navigasi dengan tombol atau keyboard |
| Unduhan Mod Lokal | Mendukung beberapa file jar dengan versi masing masing |
| Deskripsi Aman | HTML dari sumber luar dibersihkan sebelum ditampilkan |
| Tema Gelap dan Terang | Efek transisi ledakan komik lewat View Transitions API |
| Nuansa Minecraft | Blok yang bisa ditambang, notifikasi toast, efek klik, dan tombol Respawn |
| Aksesibilitas | Menghormati pengaturan pengurangan gerak pada perangkat |

<hr>

## Mengganti Konten

Mod dari Modrinth dan CurseForge muncul otomatis. Yang perlu diatur manual hanya mod lokal.

| Yang diubah | Lokasi |
|---|---|
| Daftar mod lokal | `data/local-mods.json` |
| File jar | `public/mods/files/` |
| Ikon mod | `public/mods/fotos/` |
| Screenshot | `public/mods/gallery/<id>/` |
| Deskripsi | `public/mods/deskripsi/<id>.md` |
| Tautan luar | `lib/site.js` |
| Nama akun Modrinth dan CurseForge | `USER` di `lib/mods.js`, serta alamat akun di `lib/detail.js` |

Contoh entri mod lokal:

```json
{
  "id": "mymod",
  "name": "My Mod",
  "summary": "Deskripsi singkat mod.",
  "image": "/mods/fotos/mymod.png",
  "files": [
    {
      "file": "/mods/files/mymod.jar",
      "version": "1.0.0",
      "type": "release",
      "game": ["1.21.4"],
      "loaders": ["Fabric"],
      "date": "2026-12-24"
    }
  ]
}
```

Catatan penting:

1. File jar yang belum ada di `public/` otomatis dilewati, sehingga tidak ada tombol unduh yang rusak.
2. Nilai `type` dapat berupa `release`, `beta`, atau `alpha`.
3. Screenshot diurutkan berdasarkan nama file. File `01_menu_block.png` diberi judul "Menu block".

<hr>

## SEO dan Metadata

| Item | Keterangan |
|---|---|
| Metadata | Judul, deskripsi, canonical, dan Open Graph di `app/layout.js` |
| Ikon | `favicon.ico`, `icon.png`, dan `apple-icon.png` di `app/` |
| Manifest | `app/manifest.js` agar website bisa dipasang di layar utama |

<hr>

## Teknologi

| Lapisan | Teknologi | Fungsi |
|---|---|---|
| Framework | Next.js 15 (App Router) | Routing dan rendering |
| UI | React 19 | Antarmuka berbasis komponen |
| Bahasa | JavaScript | Logika aplikasi |
| Styling | CSS biasa | Tema gelap dan terang |
| Animasi | Motion | Transisi dan spring physics |
| Konten | marked, sanitize-html | Mengubah Markdown dan membersihkan HTML |
| Data | Modrinth API, CurseForge API | Sumber data mod |
| Hosting | Vercel | Deployment dan CDN |

<hr>

## Deployment

Mod Vault adalah aplikasi Next.js tersendiri, dipasang terpisah dari portfolio.

1. Dorong repositori ke GitHub, lalu impor ke [Vercel](https://vercel.com).
2. Tambahkan `CURSEFORGE_API_KEY` di Environment Variables (tanpa `\` sebelum `$`).
3. Buka Settings, pilih Domains, lalu tambahkan `modvault.rizkymp.my.id`.
4. Di panel DNS `rizkymp.my.id`, buat record CNAME bernama `modvault` dengan target dari Vercel.

Repositori menyertakan `package-lock.json` dan `pnpm-lock.yaml`. Pilih satu pengelola paket dan hapus lockfile lainnya.

<hr>

## Kredit

1. Data mod dari [Modrinth](https://modrinth.com) dan [CurseForge](https://www.curseforge.com).
2. Motion sebagai fondasi animasi.
3. Proyek ini tidak berafiliasi dengan Mojang atau Microsoft.

<hr>

## Kontak

| Platform | Tautan |
|---|---|
| Portfolio | [rizkymp.my.id](https://www.rizkymp.my.id) |
| GitHub | [@BadutZY](https://github.com/BadutZY) |
| Instagram | [@rzky.mp_36](https://www.instagram.com/rzky.mp_36/) |
| X | [@BadutZYY_](https://x.com/BadutZYY_) |

<hr>

## Lisensi

Proyek ini beserta mod, konten, dan aset pribadi di dalamnya milik Rizky Maulana Putra. Seluruh hak dilindungi. Komponen pihak ketiga tetap tunduk pada lisensi masing masing.

<hr>

<div align="center">

**Mine it. Craft it. Play it.**

[Kembali ke Atas](#badutzy-mod-vault)

</div>
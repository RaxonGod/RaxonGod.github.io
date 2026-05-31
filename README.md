# 📁 BEM FV UNAIR — Panduan Website

## Struktur Folder
```
bem-fv-unair/
├── index.html          ← File utama website
├── css/
│   └── style.css       ← Semua tampilan/desain
├── js/
│   └── main.js         ← Animasi & interaktivitas
└── img/
    ├── logo-bem.png     ← Logo BEM (opsional)
    └── kabinet/
        ├── ketua.jpg    ← Foto Ketua Umum
        ├── wakil.jpg    ← Foto Wakil Ketua
        └── (dst...)     ← Foto menteri lainnya
```

---

## ✏️ Cara Mengisi Data Menteri

Buka `index.html`, cari bagian KABINET. Setiap menteri punya blok seperti ini:

```html
<div class="k-card"
  data-dept="pimpinan"
  data-name="Nama Ketua Umum"
  data-role="Ketua Umum"
  data-prodi="Program Studi · 20XX"
  data-photos="ketua1.jpg,ketua2.jpg">
</div>
```

### Penjelasan:
| Atribut | Isi |
|---|---|
| `data-dept` | Departemen: `pimpinan`, `akademik`, `sosmas`, `kominfo`, `eksternal`, `kewirausahaan` |
| `data-name` | Nama lengkap |
| `data-role` | Jabatan |
| `data-prodi` | Program studi dan angkatan |
| `data-photos` | Nama file foto dipisah koma. Taruh foto di folder `img/kabinet/` |

### Contoh dengan 3 foto:
```html
data-photos="budi1.jpg,budi2.jpg,budi3.jpg"
```

### Jika belum ada foto:
```html
data-photos=""
```
(akan muncul ikon placeholder secara otomatis)

---

## 🖼️ Cara Ganti Logo BEM

1. Taruh file logo di folder `img/` (contoh: `logo-bem.png`)
2. Buka `index.html`, cari baris:
   ```html
   <div class="nav-emblem">
     <span class="emblem-text">BEM</span>
   </div>
   ```
3. Hapus div tersebut, ganti dengan:
   ```html
   <img src="img/logo-bem.png" class="nav-logo-img" alt="Logo BEM">
   ```

---

## 📰 Cara Mengubah Berita

Cari bagian `<!-- ░░ BERITA ░░ -->` di `index.html`.
Edit teks judul, tag, dan tanggal di setiap `<article class="berita-card">`.

---

## 🚀 Upload ke GitHub Pages

1. Rename folder ini menjadi nama repo kamu
2. Upload semua file ke repository GitHub
3. Aktifkan GitHub Pages di Settings → Pages
4. Website bisa diakses di: `https://USERNAME.github.io/NAMA-REPO/`

---

## ✅ Tips Format Foto

- **Ukuran ideal**: 400×520 px (portrait / tegak)
- **Format**: `.jpg` atau `.webp` (lebih ringan)
- **Ukuran file**: maksimal 300 KB per foto
- **Posisi wajah**: bagian atas foto, agar tidak terpotong

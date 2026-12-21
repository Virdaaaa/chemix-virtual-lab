# CHEMIX — Laboratorium Kimia Virtual
> **"Mix, Explore & Discover!"**

CHEMIX adalah platform pembelajaran kimia interaktif berbasis web untuk siswa SMP dan guru IPA dengan konsep visual **Cute Pastel Laboratory** serta maskot ilmuwan **CHEMI**. Seluruh antarmuka, simulasi eksperimen, kuis, dan penjelasan menggunakan **Bahasa Indonesia**.

---

## Fitur Utama (6 Halaman Lengkap)

1. **Beranda (Landing Page)**  
   Logo CHEMIX, navbar responsif, hero section bersama maskot CHEMI, tombol **Mulai Eksperimen**, pratinjau 3 fitur utama, bagian **Cara Kerja**, dan footer.
2. **Pilihan Laboratorium**  
   Tiga kartu zona belajar (**Lab Pencampuran**, **Detektor Asam & Basa**, dan **Tantangan Kimia**) beserta riwayat eksperimen dan skor kuis terbaru dari SQLite.
3. **Perubahan Fisika & Kimia (13 Eksperimen Interaktif)**  
   Eksperimen langsung di layar (*gosok alat pengupas apel, tarik korek api ke lilin/kayu, gergaji balok kayu, aduk sendok, ketuk lesung/toples/paku, tekan tombol COOK rice cooker*) dengan **Mode Tantangan Klasifikasi Cepat**:
   - **Perubahan Fisika (7):** Es mencair / air membeku, air menguap, gula/garam dilarutkan, beras ditumbuk / biji kopi digiling, kayu dipotong & dirakit jadi kursi/meja, kapur barus menyublim, **lilin dibakar (lilin meleleh)**.
   - **Perubahan Kimia (6):** Kayu/kertas dibakar jadi arang/abu, fermentasi makanan (tape, tempe, yogurt/keju), besi berkarat, makanan/buah membusuk & nasi basi, apel berubah kecokelatan setelah dikupas, **beras dimasak rice cooker jadi nasi**.
   
   *(Catatan: Fitur **Lab Pencampuran** tidak dihapus — hanya disembunyikan lewat flag `SHOW_MIXING_LAB: false` di `client/src/config/features.js` agar bisa diaktifkan kembali kapan saja tanpa membuat ulang.)*
4. **Detektor Asam & Basa (Uji Kertas Lakmus Merah & Biru)**  
   Siswa dapat **menarik dan mencelupkan langsung** kertas lakmus merah dan biru ke dalam gelas kimia berisi 9 larutan sehari-hari (*Pointer Events* untuk mouse maupun sentuh), lengkap dengan riak permukaan, perubahan warna pada bagian yang tercelup, tabel sebelum–sesudah, penjelasan ilmiah, dan pelacak progres.
5. **Tantangan Kimia (Kuis Interaktif — 20 Soal)**  
   Satu soal per layar dengan **20 soal** di SQLite (**10 soal Asam & Basa Lakmus** dan **10 soal Perubahan Fisika & Kimia**), pilihan kategori, bilah progres, umpan balik langsung dari backend API, penjelasan ilmiah, dan penghitungan skor akhir di server.
6. **Halaman Hasil**  
   Menampilkan laporan hasil eksperimen pencampuran, tabel ringkasan pengujian kertas lakmus, atau skor akhir dan ulasan jawaban kuis lengkap dengan tombol **Ulangi** dan **Kembali ke Laboratorium**.

---

## Teknologi

- **Frontend:** React 18, Vite 6, CSS (tokens pastel & desain responsif), `lucide-react`
- **Backend:** Node.js, Express 4, CORS, `dotenv`
- **Database:** SQLite (menggunakan modul bawaan `node:sqlite` pada Node.js v22+, tanpa perlu kompilasi *native module* di Windows/macOS/Linux)
- **Tipografi:** Poppins (judul) & Nunito Sans (teks isi)

---

## Struktur Proyek

```text
CHEMIX/
├── package.json              # Script gabungan untuk menjalankan frontend & backend
├── scripts/dev.js            # Runner lintas-OS untuk dev server
├── server/
│   ├── .env.example
│   ├── package.json
│   ├── data/chemix.sqlite    # File database SQLite (otomatis dibuat saat seed/start)
│   └── src/
│       ├── index.js          # Entry point Express & auto-seed SQLite
│       ├── db/               # schema.sql, database.js, seed.js (10 soal edukatif)
│       ├── services/         # Logika kuis & riwayat eksperimen
│       ├── controllers/      # Handler HTTP REST API
│       └── routes/           # Route /api/quiz dan /api/experiments
└── client/
    ├── index.html
    ├── vite.config.js        # Proxy /api → http://localhost:3001
    └── src/
        ├── styles/           # tokens.css & global.css
        ├── data/             # Data eksperimen pencampuran & 9 larutan lakmus
        ├── services/api.js   # Klien REST API
        ├── components/       # Navbar, Footer, Logo, ChemiMascot, Toast, SVG Lab
        └── pages/            # 6 halaman lengkap CHEMIX
```

---

## Cara Instalasi & Menjalankan Secara Lokal

### Prasyarat
- **Node.js v22+** (disarankan v22.16.0 atau lebih baru karena memakai modul bawaan `node:sqlite`)
- **npm**

### 1. Instal Dependensi
Dari folder utama `d:\CHEMIX`:

```bash
npm run install:all
```

*(Atau instal terpisah: `npm --prefix server install` dan `npm --prefix client install`.)*

### 2. Konfigurasi Environment (Opsional)
Backend sudah memiliki nilai default yang siap jalan. Jika ingin menyesuaikan, salin file contoh:

```bash
copy server\.env.example server\.env
```

Isi `server/.env`:
```env
PORT=3001
DB_PATH=./data/chemix.sqlite
CORS_ORIGIN=http://localhost:5173
```

### 3. Seed Database SQLite
Database akan otomatis dibuat dan di-seed saat server pertama kali dijalankan. Untuk menjalankan seed secara manual (atau reset soal dengan `--force`):

```bash
npm run seed
```

### 4. Jalankan Frontend & Backend

```bash
npm run dev
```

Atau jalankan di dua terminal terpisah:
```bash
npm run dev:server   # Backend API → http://localhost:3001
npm run dev:client   # Frontend UI → http://localhost:5173
```

Buka browser di **http://localhost:5173**.

---

## Daftar Endpoint REST API

| Method | Endpoint | Deskripsi |
|---|---|---|
| `GET` | `/api/health` | Cek status server & jumlah soal di SQLite |
| `GET` | `/api/quiz/questions?category=semua&limit=10` | Ambil soal kuis & pilihan (tanpa kunci jawaban) |
| `POST` | `/api/quiz/check-answer` | Validasi satu jawaban (`{ questionId, selectedKey }`) |
| `POST` | `/api/quiz/submit` | Hitung skor akhir di server & simpan ke SQLite |
| `GET` | `/api/quiz/results?limit=10` | Ambil riwayat skor kuis terbaru |
| `DELETE` | `/api/quiz/results?confirm=true` | Hapus semua skor kuis (wajib konfirmasi `confirm=true`) |
| `POST` | `/api/experiments/log` | Simpan catatan eksperimen ke SQLite |
| `GET` | `/api/experiments/history?limit=15` | Ambil riwayat eksperimen terbaru |

---

## Catatan Ilmiah & Edukasi
- Seluruh animasi merupakan **representasi edukatif** untuk memudahkan pemahaman konsep IPA SMP, bukan pengganti pengukuran laboratorium sebenarnya.
- Pada larutan shampo, sebagian produk modern diformulasikan dengan pH mendekati netral; catatan ini turut disertakan pada penjelasan ilmiah agar siswa mendapatkan informasi yang akurat.

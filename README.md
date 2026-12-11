# Website Sistem Pendaftaran Anggota Organisasi Mahasiswa

## 1. Nama Proyek
**HIMA Kreatif — Website Pendaftaran Anggota Baru**

## 2. Tujuan
Menyediakan halaman informasi organisasi dan formulir pendaftaran anggota baru secara online. Website ini membantu calon anggota mengirimkan data dengan format yang lebih terstruktur dan memudahkan panitia dalam memberikan informasi awal.

## 3. Fitur
- Halaman utama berisi profil singkat organisasi.
- Informasi kegiatan: workshop, proyek kolaboratif, dan aksi sosial.
- Tujuan organisasi.
- Formulir nama lengkap, NIM, email, program studi, alasan bergabung, dan persetujuan.
- Validasi kolom wajib dan format email.
- Notifikasi berhasil/gagal menggunakan JavaScript.
- Penyimpanan data demonstrasi menggunakan `localStorage` pada browser.
- Navigasi responsif untuk desktop, tablet, dan smartphone.

> **Catatan penting:** versi proyek ini adalah prototipe front-end. Data `localStorage` hanya tersimpan pada browser/perangkat yang digunakan dan tidak otomatis terkirim ke panitia atau tersimpan di database pusat. Untuk operasional nyata, hubungkan formulir ke backend/API dan database, tambahkan autentikasi serta kebijakan privasi.

## 4. Teknologi
- HTML5: struktur dan elemen semantik halaman.
- CSS3: tata letak, warna, tipografi, animasi ringan, dan media query responsif.
- JavaScript: validasi formulir, navigasi mobile, notifikasi, dan penyimpanan lokal.
- GitHub Pages: hosting website statis.

## 5. Struktur Folder
```text
pendaftaran-anggota-organisasi/
├── index.html
├── style.css
├── script.js
└── README.md
```

## 6. Wireframe / Rancangan Halaman
```text
┌──────────────────────────────────────────────────┐
│ LOGO HIMA       Beranda Tentang Kegiatan Tujuan   │
├──────────────────────────────────────────────────┤
│                                                  │
│  OPEN RECRUITMENT             ILUSTRASI / VISUAL  │
│  Kembangkan ide.                                 │
│  Wujudkan aksi.                                  │
│  [Gabung Sekarang]                               │
├──────────────────────────────────────────────────┤
│  TENTANG KAMI             DESKRIPSI ORGANISASI    │
│                           Nilai / keunggulan      │
├──────────────────────────────────────────────────┤
│  KEGIATAN                                           │
│  [Workshop]       [Kolaborasi]       [Aksi Sosial] │
├──────────────────────────────────────────────────┤
│  TUJUAN ORGANISASI         DAFTAR TUJUAN           │
├──────────────────────────────────────────────────┤
│  AJAKAN BERGABUNG          FORMULIR PENDAFTARAN    │
│                            Nama, NIM, Email,       │
│                            Prodi, Alasan, [Kirim]  │
├──────────────────────────────────────────────────┤
│  FOOTER / IDENTITAS ORGANISASI                     │
└──────────────────────────────────────────────────┘
```

## 7. Cara Menjalankan Website
1. Unduh dan ekstrak folder proyek.
2. Buka folder `pendaftaran-anggota-organisasi`.
3. Jalankan dengan membuka `index.html` di browser (Chrome, Firefox, Edge).
4. Untuk pengalaman pengembangan, buka folder melalui Visual Studio Code dan jalankan menggunakan ekstensi Live Server.

Tidak diperlukan instalasi framework atau dependency tambahan.

## 8. Pengujian Fitur
| No. | Skenario pengujian | Hasil yang diharapkan |
|---|---|---|
| 1 | Membuka `index.html` | Halaman utama tampil tanpa error |
| 2 | Klik tautan navigasi | Berpindah ke bagian yang dipilih |
| 3 | Membuka menu pada layar kecil | Menu mobile dapat dibuka dan ditutup |
| 4 | Mengirim formulir kosong | Pesan validasi muncul dan pengiriman dihentikan |
| 5 | Mengisi email dengan format salah | Pesan kesalahan format email muncul |
| 6 | Tidak mencentang persetujuan | Pengiriman ditolak dan pesan ditampilkan |
| 7 | Mengisi seluruh data dengan benar | Notifikasi pendaftaran berhasil muncul |
| 8 | Setelah berhasil, periksa formulir | Kolom formulir kembali kosong |
| 9 | Mengirim data valid, lalu periksa penyimpanan | Data demo tersimpan di `localStorage` browser |
| 10 | Mengubah lebar layar desktop/tablet/ponsel | Layout menyesuaikan ukuran layar |

### Cara memeriksa data demo
Buka Developer Tools browser → **Application** (Chrome/Edge) → **Local Storage** → alamat halaman → cari key `himaRegistrations`. Data ini hanya untuk simulasi dan jangan digunakan untuk mengumpulkan data pribadi sungguhan.

## 9. Deployment ke GitHub Pages
1. Login ke [GitHub](https://github.com/) dan pilih **New repository**.
2. Beri nama repository, misalnya `pendaftaran-anggota-organisasi`, lalu buat repository.
3. Unggah `index.html`, `style.css`, `script.js`, dan `README.md` ke repository (atau push melalui Git).
4. Buka **Settings → Pages**.
5. Pada bagian **Build and deployment**, pilih **Deploy from a branch**.
6. Pilih branch `main` dan folder `/ (root)`, lalu klik **Save**.
7. Tunggu proses deployment selesai. GitHub akan menampilkan URL website pada halaman Pages, biasanya berbentuk `https://username.github.io/nama-repository/`.
8. Buka URL tersebut dan ulangi pengujian formulir serta tampilan responsif.

## 10. Alasan Desain dan Teknologi
- Navigasi sederhana dan tombol ajakan bergabung memudahkan calon anggota menemukan formulir.
- Susunan satu halaman (single page) mengelompokkan profil, kegiatan, tujuan, dan pendaftaran agar informasi mudah dipahami.
- Warna hijau, latar netral, dan tipografi tegas memberi kesan segar serta sesuai dengan lingkungan organisasi kreatif.
- HTML5 semantik membantu struktur halaman lebih jelas; CSS media queries menjaga tampilan pada berbagai ukuran layar.
- JavaScript digunakan untuk validasi dan umpan balik langsung tanpa memuat ulang halaman.
- GitHub Pages cocok untuk prototipe karena dapat meng-host file statis secara gratis.

## 11. Pengembangan Lanjutan
Untuk digunakan oleh organisasi secara nyata, tambahkan backend (misalnya PHP atau Node.js), database (MySQL/PostgreSQL), dashboard admin, ekspor data, pembatasan akses, validasi sisi server, HTTPS, dan pemberitahuan kepada panitia. Sediakan pemberitahuan privasi serta batasi pengumpulan data hanya sesuai kebutuhan.

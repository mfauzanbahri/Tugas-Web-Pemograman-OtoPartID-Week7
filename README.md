# OtoPartID – Frontend

Muhammad Fauzan Bahri · 103022400011 · SE4804

Katalog dan pembanding harga sparepart kendaraan. Project ini adalah kerangka
awal aplikasi fullstack yang akan dikembangkan sampai Pekan 14 (Pekan 11:
disambungkan ke backend/API).

## Entitas utama

**Sparepart**: `id`, `nama`, `merek`, `kategori`, `kendaraan`, `harga`, `toko`

## Fitur (Bab 6 – React Dasar)

- 6 component terpisah di `src/components/`
- State daftar sparepart (array) di `App.jsx`
- Render list dengan `.map()` dan `key` unik
- Form controlled component + tombol **Tambah**
- Conditional rendering: "Belum ada data sparepart" saat daftar kosong
- Tombol **Hapus** pada tiap kartu

## Struktur component

| Component | Props | Fungsi |
|---|---|---|
| `Header` | – | Judul dan tagline aplikasi |
| `RingkasanSparepart` | `daftar` | Total, harga termurah, rata-rata, jumlah kategori |
| `FormTambahSparepart` | `onTambah` | Form input sparepart baru |
| `DaftarSparepart` | `daftar`, `onHapus` | Render list + kondisi kosong |
| `KartuSparepart` | `sparepart`, `onHapus` | Kartu satu sparepart |
| `BadgeKategori` | `kategori` | Label kategori |

## Fitur Tugas Bab 7 (Ajax dan Konsumsi API)

- Bagian **Toko rekanan** mengambil data dari API memakai `fetch()` + `async/await`
- Tiga kondisi: loading (spinner), success (daftar kartu), error (pesan + tombol **Coba Lagi**)
- Data API dirender dengan `.map()` dan `key` unik

| Component | Props | Fungsi |
|---|---|---|
| `TokoRekanan` | – | Menyimpan state status/data dan memanggil API |
| `KartuToko` | `toko` | Kartu satu toko rekanan |
| `IndikatorLoading` | `teks` | Spinner saat data dimuat |
| `PesanError` | `pesan`, `onCobaLagi` | Pesan gagal + tombol Coba Lagi |

### Penjelasan

**Endpoint yang dipakai.** Saya memakai `GET https://jsonplaceholder.typicode.com/users`.
Ini mock API gratis, tanpa pendaftaran, dan mendukung CORS, jadi bisa dipanggil langsung
dari browser. Data `users` punya nama perusahaan, nama pemilik, kota, telepon, dan email,
yang cocok saya pakai sebagai data **toko rekanan** di OtoPartID. Karena aplikasi ini
pembanding harga sparepart, informasi toko tempat sparepart dijual memang dibutuhkan.
Data dari API saya ubah bentuknya dulu lewat `.map()` supaya sesuai kebutuhan tampilan
(`company.name` jadi nama toko, `address.city` jadi kota).

**Pola loading dan error.** Semuanya ada di `src/components/TokoRekanan.jsx`.
- State `status` bernilai `'loading'`, `'success'`, atau `'error'`. State `daftarToko`
  menyimpan data dan `pesanError` menyimpan teks kesalahan.
- Fungsi `ambilTokoRekanan` mengatur alurnya: di awal mengubah status ke `'loading'`,
  lalu `fetch()` dipanggil di dalam `try`. Kalau `respons.ok` bernilai false (misalnya 404),
  saya lempar `Error` sendiri karena `fetch` tidak otomatis menganggap itu error. Kalau
  berhasil, data disimpan dan status jadi `'success'`. Semua kegagalan ditangkap di `catch`,
  lalu status jadi `'error'` dan pesannya disimpan.
- `useEffect` memanggil `ambilTokoRekanan` saat component pertama tampil, dengan
  `AbortController` untuk membatalkan request kalau component dilepas.
- Saat render, tiap status ditampilkan dengan conditional rendering: `IndikatorLoading`
  untuk loading, `PesanError` untuk error, dan `KartuToko` yang dirender lewat `.map()`
  untuk success.
- Interaksi: tombol **Coba Lagi** di `PesanError` hanya muncul saat error dan memanggil
  `ambilTokoRekanan` lagi.

## Menjalankan

```bash
npm install
npm run dev
```

Buka http://localhost:5173

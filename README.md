# NADÉRA — Digital Store & Order Management (Toko Tas)

Aplikasi toko tas online berbasis web untuk menampilkan katalog tas, kategori dan harga produk, keranjang belanja, serta pemesanan produk. Dibuat sebagai **Proyek Individu UAS** (tingkat menengah) tema nomor 17: *Digital Store & Order Management*.

| | |
|---|---|
| **Nama** | Nadilla Fratiwi |
| **NIM** | 241091700066 |
| **Kelas** | 05SISP002 |


## Fitur per Halaman

| Halaman | Fitur |
|---|---|
| `index.html` (Katalog) | Daftar 8 tas, filter kategori, pencarian langsung, urutan harga |
| `product.html` (Detail) | Foto per warna, pilihan warna, jumlah, tambah ke keranjang |
| `cart.html` (Keranjang) | Update jumlah, simpan untuk nanti, hapus dengan konfirmasi, total belanja |
| `checkout.html` (Pemesanan) | Formulir dengan validasi, pembayaran QRIS, kode pesanan, riwayat pesanan |

## Teknologi

| Bagian | Teknologi |
|---|---|
| Struktur | HTML5, Semantic HTML |
| Tampilan | CSS3 (variabel CSS, grid, flexbox, `@media` responsif) |
| Logika | JavaScript (function, selection, looping, object, DOM, EventListener) |
| Library | jQuery 3.7.1 (CDN) |
| Penyimpanan | LocalStorage (tanpa backend dan database) |
| Font | Fraunces dan DM Sans (Google Fonts) |

## Ketentuan Tugas dan Penerapannya

| Ketentuan | Penerapan |
|---|---|
| Minimal 3 halaman HTML saling terhubung | 4 halaman: `index.html`, `product.html`, `cart.html`, `checkout.html` |
| Minimal 5 fitur utama | Katalog, pencarian dan filter, detail dengan pilihan warna, keranjang (update, simpan, hapus), pemesanan dengan QRIS, riwayat pesanan |
| HTML5 dan Semantic HTML | `header`, `nav`, `main`, `section`, `aside`, `footer`, `label` terhubung ke input |
| CSS responsif | Grid `auto-fill`, `@media (max-width: 720px)` |
| Function, selection, looping, object | `renderProducts`, `handleAksi` / `if`, `else if` / `forEach`, `for...in` / array `products` dan objek `order` |
| DOM dan EventListener | `createElement`, `addEventListener` pada tombol kategori dan formulir |
| jQuery minimal satu fitur | Pencarian langsung, notifikasi toast, event delegation, tampil/sembunyi QRIS |
| Validasi form | Objek `rules` dan fungsi `cekField` |
| LocalStorage | Menyimpan keranjang, barang tersimpan, dan riwayat pesanan |
| Berjalan di browser | Buka `index.html`, tanpa server |

## Struktur Folder

```
.
├── index.html        # Katalog
├── product.html      # Detail produk (product.html?id=1)
├── cart.html         # Keranjang
├── checkout.html     # Pemesanan
├── css/
│   └── style.css     # Seluruh tampilan
├── js/
│   └── app.js        # Seluruh logika (15 bagian bernomor)
└── images/           # Foto produk dan gambar QRIS
```

## Alur Penggunaan

1. Buka **Katalog**, cari atau filter tas.
2. Klik tas untuk membuka **Detail**, pilih warna dan jumlah, lalu *Tambah ke keranjang*.
3. Di **Keranjang**, ubah jumlah lalu klik *Update keranjang*. Gunakan *Simpan* atau *Hapus* bila perlu.
4. Klik *Lanjut pesan*, isi data pembeli, pilih metode pembayaran, lalu *Pesan sekarang*.
5. Pesanan muncul di **Riwayat pesanan**.

## Validasi Formulir

| Kolom | Aturan |
|---|---|
| Nama | Minimal 3 karakter |
| Email | Format email yang valid |
| Nomor HP | Diawali `08` atau `+628`, diikuti 8–11 angka |
| Alamat | Minimal 10 karakter |
| Metode pembayaran | Wajib dipilih |

Pesanan tidak bisa dikirim jika masih ada perubahan jumlah yang belum di-*update* atau jika keranjang kosong.

## Catatan

- Proyek ini adalah simulasi toko online untuk keperluan tugas. Tidak ada server, sehingga data hanya tersimpan di browser masing-masing, dan pembayaran QRIS hanya ditampilkan sebagai gambar, tanpa verifikasi otomatis.
- Foto produk dan gambar QRIS berada di folder `images/`.

## Penulis

**Nadilla Fratiwi** — 241091700066 — 05SISP002

# Vigenère Cipher Converter

Website sederhana, modern, responsif, dan user friendly untuk melakukan konversi **plaintext menjadi ciphertext** maupun **ciphertext menjadi plaintext** menggunakan algoritma **Vigenère Cipher**.

## Deskripsi Proyek

Proyek ini merupakan website berbasis HTML, CSS, dan JavaScript yang dirancang untuk mempermudah pengguna dalam memahami dan mencoba proses kriptografi klasik menggunakan algoritma Vigenère. Aplikasi ini memungkinkan pengguna memasukkan teks dan kata kunci, lalu memprosesnya menjadi ciphertext atau mengembalikannya kembali menjadi plaintext.

Tampilan website dibuat dengan gaya **clean UI**, **modern**, serta **responsif** agar tetap nyaman digunakan pada desktop, tablet, maupun smartphone.

## Fitur Utama

* Konversi **Plaintext → Ciphertext**
* Konversi **Ciphertext → Plaintext**
* Desain modern dan minimalis
* Responsif di berbagai ukuran layar
* Antarmuka sederhana dan mudah digunakan
* Tombol salin hasil
* Tombol reset input dan output
* Validasi input sederhana

## Teknologi yang Digunakan

* **HTML5** untuk struktur halaman
* **CSS3** untuk styling dan tampilan modern
* **JavaScript** untuk logika konversi algoritma Vigenère

## Cara Kerja Singkat

Algoritma Vigenère adalah metode kriptografi klasik yang menggunakan **kata kunci** untuk menggeser huruf pada teks.

* **Plaintext** adalah teks asli sebelum dienkripsi.
* **Ciphertext** adalah teks hasil enkripsi.
* **Kata kunci** digunakan sebagai dasar pergeseran huruf pada setiap karakter.

Pada website ini:

* Jika pengguna memilih mode **Plaintext → Ciphertext**, maka teks asli akan diubah menjadi teks terenkripsi.
* Jika pengguna memilih mode **Ciphertext → Plaintext**, maka teks terenkripsi akan dikembalikan menjadi teks asli.

Karakter selain huruf, seperti spasi, angka, dan tanda baca, akan tetap dipertahankan.

## Struktur Proyek

```bash
project-folder/
│── index.html
└── README.md
```

## Cara Menjalankan Proyek

1. Download atau clone repository ini.
2. Pastikan file `index.html` sudah tersedia.
3. Buka file `index.html` menggunakan browser.
4. Masukkan plaintext atau ciphertext.
5. Masukkan kata kunci.
6. Pilih proses konversi sesuai kebutuhan.
7. Hasil akan tampil secara otomatis pada area output.

## Cara Penggunaan

### 1. Mengubah Plaintext menjadi Ciphertext

* Pilih mode **Plaintext → Ciphertext**
* Masukkan teks asli pada kolom input
* Masukkan kata kunci
* Klik tombol proses
* Hasil ciphertext akan muncul pada kolom output

### 2. Mengubah Ciphertext menjadi Plaintext

* Pilih mode **Ciphertext → Plaintext**
* Masukkan teks terenkripsi pada kolom input
* Masukkan kata kunci yang sama
* Klik tombol proses
* Hasil plaintext akan muncul pada kolom output

## Kelebihan Website

* Mudah digunakan oleh pemula
* Tampilan bersih dan profesional
* Cocok untuk tugas sekolah, kuliah, atau pembelajaran kriptografi
* Tidak membutuhkan database atau backend
* Dapat dijalankan langsung di browser

## Contoh Penggunaan

### Input

* **Plaintext:** `HELLO WORLD`
* **Kata Kunci:** `KEY`

### Output

* **Ciphertext:** `RIJVS UYVJN`

## Catatan

* Kata kunci sebaiknya menggunakan huruf saja agar hasil lebih optimal.
* Huruf besar dan kecil akan tetap diproses dengan baik.
* Website ini menggunakan algoritma kriptografi klasik untuk tujuan pembelajaran, bukan untuk keamanan data tingkat tinggi.

## Pengembangan Selanjutnya

Beberapa pengembangan yang bisa ditambahkan pada proyek ini:

* Riwayat konversi
* Tombol download hasil
* Mode dark/light toggle
* Animasi transisi tambahan
* Penjelasan langkah-langkah proses enkripsi dan dekripsi
* Dukungan upload file teks

## Author

**Nama:** Dimas Abdus Syukur
**Proyek:** Website Konversi Plaintext dan Ciphertext dengan Algoritma Vigenère

## Lisensi

Proyek ini bebas digunakan untuk keperluan pembelajaran dan pengembangan pribadi.

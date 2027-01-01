# Kautsar 165: laporan keuangan

Aplikasi web yang bisa dipasang di Android dan iPhone. Ada tiga jendela: Rumah (rekap harian seminggu), Bulanan (rekap per minggu dengan total sebulan), dan Akun.

- Laba bersih = service + laba aksesoris + laba voucher dan pulsa − pengeluaran
- Total pendapatan = uang cash + uang transfer (tidak mengubah laba bersih)

## Isi

- `index.html`: tampilan dan hitungan
- `xlsx.js`: pembuat file Excel
- `config.js`: sambungan ke Firebase
- `firestore.rules`: aturan keamanan, disalin ke Firebase Console
- `firebase/`: pustaka Firebase dan `data.js` untuk menyimpan data
- `sw.js`, `manifest.webmanifest`, `icon-*.png`: supaya bisa dipasang dan dibuka tanpa internet

Data keuangan disimpan di Firebase, tidak di repositori ini.

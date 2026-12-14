# Arsitektur adopsi ITATS Design System

Status: keputusan awal, 23 September 2026. Implementasi bertahap; dokumen ini belum menjanjikan paket komponen siap salin.

## Fondasi

HTML, CSS, Bootstrap 5.3.3, dan vanilla JavaScript tetap menjadi jalur utama. Prinsip yang diambil dari shadcn/ui adalah kode terbuka, komposisi, token semantik, distribusi yang jelas, serta dokumentasi yang dapat dipakai developer dan AI. Antarmuka React/Tailwind dapat dibuat sebagai adapter terpisah bila ada aplikasi yang membutuhkannya.

## Dua cara konsumsi

1. **Aset bersama berversi** untuk aplikasi Bootstrap yang ingin memperoleh perbaikan sistem secara terpusat. Muat Bootstrap CSS, CSS ITATS, dan hanya JavaScript runtime yang diperlukan. Berkas runtime sudah dipisah menjadi `js/runtime.js`, tetapi repo belum memiliki rilis bertag; contoh di `README.md` masih menunjuk ke `main`, sehingga cara ini belum mempunyai jaminan versi stabil.
2. **Salin komponen pilihan** untuk aplikasi yang perlu mengubah markup atau perilaku secara lokal. Paket tiap komponen kelak harus mencantumkan markup, CSS, JavaScript bila ada, token yang dipakai, dependensi Bootstrap, dan versi asal. Saat ini halaman HTML adalah contoh, belum paket mandiri.

Jangan menggabungkan kedua cara tanpa aturan kepemilikan: aplikasi perlu tahu apakah ia menerima pembaruan dari aset bersama atau merawat salinan lokal.

## Sumber kebenaran

- Saat ini `css/style.css` adalah sumber token dan aturan visual. `js/runtime.js` memuat perilaku aplikasi, `js/docs.js` memuat interaksi dokumentasi, dan `js/script.js` tetap tersedia sebagai bundel kompatibilitas lama. Jangan menganggap blok kode dalam halaman HTML sebagai implementasi kanonis sebelum diperiksa.
- Arah target: token semantik ITATS sebagai sumber warna/spacing; Bootstrap CSS sebagai fondasi; contoh markup/berkas komponen yang dapat disalin sebagai sumber komponen; halaman dokumentasi mengambil contoh dari sumber tersebut atau diperiksa otomatis agar tidak menyimpang.
- Katalog metadata komponen harus menunjuk ke berkas kanonis, menjelaskan dependensi dan statusnya. Katalog yang sama menjadi masukan untuk quick start, AI agent, registry, dan kemungkinan MCP.
- MCP adalah lapisan akses opsional. Dokumentasi dan katalog tetap harus berguna tanpa MCP.

## Nama dan cakupan

- Gunakan nama komponen yang stabil, tunggal, dan berbasis fungsi: `button`, `form-field`, `dialog`, `dropdown`, `data-table`. Gunakan nama pola untuk gabungan komponen: `dashboard-shell`, `filter-bar`, `empty-state`.
- Selaraskan istilah di halaman dan katalog. Contoh: `modals.html` mendokumentasikan `dialog`; `tables.html` mendokumentasikan tabel dasar, sedangkan `data-table.html` adalah pola tabel data.
- Variasi visual adalah varian dari komponen yang sama bila semantik dan perilakunya sama. Pecah menjadi komponen lain jika perilaku atau dependensinya berbeda.
- Kelas `--itats-*` dan token semantik adalah milik sistem ITATS. Alias `--bs-*` dipertahankan selama migrasi untuk kompatibilitas aplikasi lama.

## Kebijakan perubahan awal

- **Patch:** perbaikan bug visual, aksesibilitas, atau dokumentasi yang tidak mengubah API/markup yang dijanjikan.
- **Minor:** varian atau komponen baru yang kompatibel dengan penggunaan terdahulu.
- **Major:** perubahan nama kelas/token, struktur markup wajib, dependensi runtime, atau perilaku yang memerlukan migrasi aplikasi.
- Setiap rilis perlu tag tetap, changelog, dan contoh pembaruan. Query `?v=` boleh membantu cache, tetapi bukan identitas rilis.
- Sebelum menyebut suatu komponen “siap produksi”, periksa state, desktop/mobile, keyboard, dependensi, dan contoh di aplikasi terpisah.

## Alur contoh untuk aplikasi baru

1. Pilih kebutuhan, misalnya form pengajuan mahasiswa.
2. Temukan pola `form-field`, `button`, dan state validasi di katalog.
3. Pilih cara konsumsi: aset berversi untuk markup standar atau salinan komponen jika perlu perilaku lokal.
4. Pasang Bootstrap dan berkas ITATS yang tercantum di metadata komponen.
5. Salin markup kanonis, isi label/data nyata, lalu uji mobile, keyboard, dan validasi.
6. Kunci versi asal. Saat memperbarui, baca changelog dan catatan migrasi.

Langkah 2 sampai 4 masih bersifat target. Inventaris awal ada di `plan/component-inventory.md` pada workspace pengembangan; folder `plan/` sengaja diabaikan Git.

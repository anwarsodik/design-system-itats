# Kontrak state komponen prioritas

Status: kontrak untuk implementasi dan review. Tabel ini menyatakan state yang harus dicakup sebelum suatu komponen dinyatakan siap produksi; keberadaannya belum menyatakan semua state sudah diimplementasikan.

| Komponen | State dan perilaku wajib | Pemeriksaan utama |
|---|---|---|
| Button | default, hover, fokus, disabled; loading hanya untuk aksi asinkron; sukses/gagal ditampilkan oleh konteks aksi | Nama aksesibel, jenis tombol (`button`/`submit`), target sentuh mobile, kontras setiap varian |
| Form Field | kosong, terisi, fokus, disabled, invalid, valid bila perlu, loading bila data diambil | Label terhubung, helper/error terhubung, error tidak hanya warna |
| Dialog | tertutup, terbuka, aksi proses, gagal, berhasil bila relevan | Fokus masuk dan kembali, Escape, judul, aksi batal yang jelas |
| Dropdown | tertutup, terbuka, item fokus, item disabled | Keyboard, Escape, aksi item nyata, posisi pada layar kecil |
| Table | terisi, kosong, loading, error; responsif untuk kolom lebar | Header tabel, scroll horizontal hanya pada tabel, informasi status tidak hanya warna |
| Data Table | state Table ditambah hasil pencarian kosong, filter aktif, seleksi baris, pagination | Aksi bulk dan baris berfungsi; jumlah hasil dan halaman konsisten dengan data |
| Dashboard Shell | navigasi terbuka/tertutup di mobile, konten kosong, loading, error | Fokus menu, Escape, tidak ada overflow, navigasi menuju halaman nyata |

## Aturan lintas komponen

- Semua elemen interaktif dapat dijangkau dengan Tab dan mempunyai indikator fokus yang terlihat.
- Gunakan elemen HTML sesuai fungsi; gunakan ARIA hanya untuk melengkapi semantik atau saat tidak ada elemen asli yang cocok.
- State kosong menjelaskan sebab dan tindakan berikutnya; state error menjelaskan kegagalan dan pemulihan.
- Loading tidak boleh menyembunyikan nama aksi atau membuat pengguna mengirim aksi yang sama berulang kali.
- Contoh dokumentasi harus membedakan data demo dari perilaku siap produksi.

KOMIKK — Website komik format vertikal

CARA MENAMBAHKAN GAMBAR (UPLOAD MANUAL)
1. Buka folder komik/reborn/.
2. Ganti cover.jpg dengan gambar sampul komik milikmu.
3. Buka folder bagian-1. Jika belum ada, buat folder bernama bagian-1.
4. Simpan gambar slide dengan nama berurutan:
   slide-01.jpg, slide-02.jpg, ... slide-24.jpg
5. Upload/sinkronkan seluruh file ke hosting lagi.

CATATAN:
- Website ini statis, jadi tidak ada halaman admin atau database.
- Untuk menambah bagian baru, salin folder bagian-1 menjadi bagian-2 dan sesuaikan reader.js.
- Format gambar yang disiapkan adalah JPG. Pastikan nama file dan huruf kecilnya sama.
- Jangan menghapus index.html, reader.html, style.css, atau reader.js.

PUBLISH GRATIS DENGAN GITHUB PAGES (HP ANDROID)
1. Buat/login akun di https://github.com
2. Buat repository baru bernama komikk (pilih Public).
3. Ekstrak ZIP ini di HP, lalu upload isi folder KOMIKK ke repository.
   Pastikan index.html berada di bagian paling luar repository, bukan di dalam folder KOMIKK.
4. Di repository buka Settings > Pages.
5. Pada Build and deployment pilih Deploy from a branch.
6. Pilih branch main dan folder /(root), lalu Save.
7. Tunggu proses selesai. Alamat website akan muncul di halaman Pages, biasanya:
   https://USERNAME.github.io/komikk/

Untuk update komik, upload gambar baru ke repository dengan nama file yang sesuai.

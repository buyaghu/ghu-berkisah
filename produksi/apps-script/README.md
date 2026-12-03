# Penanda otomatis "Dibuat untuk anak-anak" (Apps Script)

Masalah: tool Composio tidak bisa mengisi `selfDeclaredMadeForKids`, jadi video hasil unggah sesi 15.01
selalu `madeForKids=false` dan Buya harus mengubahnya manual di YouTube Studio.

Solusi: skrip kecil `MadeForKids.gs` berjalan di Google Apps Script **atas nama akun channel Ghu Berkisah**,
tiap 10 menit. Video baru yang belum ditandai langsung diubah menjadi "Dibuat untuk anak-anak".
Skrip juga menyetel bahasa audio & metadata video ke Indonesia (`id`) bila belum.
Tanpa token di repo, tanpa audit API, gratis. Privasi dan jadwal video tidak disentuh.

## Pemasangan (sekali, ±5 menit, oleh Buya)

1. Buka <https://script.google.com>, login dengan **akun Google pemilik channel Ghu Berkisah**
   (kalau channel memakai Brand Account, pilih akun/channel Ghu Berkisah saat diminta).
2. **Proyek baru** → beri nama `Ghu Berkisah - Made for Kids`.
3. Hapus isi `Code.gs`, tempel seluruh isi `MadeForKids.gs`, lalu simpan.
4. Panel kiri **Layanan (+)** → pilih **YouTube Data API v3** → Tambahkan (identifier `YouTube`).
5. Di menu fungsi atas pilih `tandaiDibuatUntukAnak` → **Jalankan** → izinkan akses
   (muncul "Google belum memverifikasi aplikasi ini" → Lanjutan → Buka proyek → Izinkan; ini wajar untuk skrip pribadi).
   Pastikan saat memilih akun, yang dipilih adalah channel **Ghu Berkisah**.
6. Cek **Log eksekusi**: harus muncul daftar video yang ditandai, atau kosong bila semua sudah benar.
7. Pilih fungsi `pasangPemicu` → **Jalankan** sekali. Cek menu **Pemicu** (ikon jam): ada satu pemicu tiap 10 menit.

## Alur harian setelah terpasang

- 15.01 sesi unggah mengunggah video *private* (seperti sekarang).
- Maksimal 10 menit kemudian skrip menandai "Dibuat untuk anak-anak".
- 16.30 sesi pemeriksaan melihat `madeForKids=true`, lalu membuat video Publik lewat `YOUTUBE_UPDATE_VIDEO`
  (aturan yang sudah ada di `PROSEDUR.md`). Buya tidak perlu membuka Studio lagi.

## Catatan

- Skrip hanya memeriksa 25 unggahan terbaru dan tidak pernah mengubah privasi.
- Kuota: tiap jalan ±3 unit + 50 unit per video yang diubah, jauh di bawah kuota harian 10.000.
- Mematikan: hapus pemicu di menu **Pemicu** Apps Script.

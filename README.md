# Website Ulang Tahun Winda

## Menjalankan di komputer
Butuh Node.js 20 atau lebih baru.

    npm install
    npm run dev

Buka http://localhost:3000
Sebelum 23 Desember, pakai http://localhost:3000/?preview untuk melihat isinya.

## Mengubah isi
Edit `app/config.js` (surat, nama pengirim, doa, gambar, zona waktu). Lagu ada di `app/lagu.js`.

## Online-kan (Vercel)
1. Upload folder ini ke repository GitHub.
2. Buka vercel.com, pilih "Add New Project", pilih repository tersebut, klik Deploy.

Atau langsung dari folder ini: `npx vercel --prod`

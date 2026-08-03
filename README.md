# Division GraBBOX

Aplikasi web interaktif untuk membantu murid memahami operasi bahagi nilai tempat menggunakan visual Puluh dan Sa, pengiraan langkah demi langkah, pendaftaran pengguna, log masuk pengguna, dan panel pentadbir.

## Fail Dalam Folder Ini

- `index.html`
- `styles.css`
- `app.js`
- `firebase-config.js`
- `firestore.rules`
- `FIREBASE-SETUP.md`
- `assets/loading-logo.png`
- `.nojekyll`

## Cara Upload Ke GitHub Pages

1. Buat repository baru di GitHub.
2. Upload semua fail dalam folder ini ke root repository.
3. Pergi ke `Settings` > `Pages`.
4. Pilih `Deploy from a branch`.
5. Pilih branch `main` dan folder `/root`.
6. Tekan `Save`.

## Setup Firebase

Rujuk `FIREBASE-SETUP.md`.

Ringkasnya:

1. Buat Firebase Web App.
2. Tampal config ke dalam `firebase-config.js`.
3. Aktifkan Authentication `Email/Password`.
4. Aktifkan Firestore.
5. Publish rules daripada `firestore.rules`.
6. Cipta akaun pentadbir di Firebase Authentication.
7. Masukkan UID pentadbir sebagai document dalam collection `admins`.

## Log Masuk Pentadbir Lokal

Password sementara pentadbir:

```text
admin123
```

## Nota Penting

Jika `firebase-config.js` belum diisi, aplikasi masih boleh dibuka tetapi data pendaftaran hanya disimpan sementara dalam `localStorage` browser. Selepas Firebase siap dikonfigurasi, data pengguna dan admin akan menggunakan Firebase Authentication dan Firestore.

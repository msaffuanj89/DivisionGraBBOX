# Setup Firebase Untuk Division GraBBOX

Fail yang berkaitan:

- `firebase-config.js`
- `firestore.rules`
- `firebase.json`
- `.firebaserc.example`

## 1. Buat Firebase Project

1. Buka Firebase Console.
2. Buat project baru.
3. Tambah Web App.
4. Salin `firebaseConfig`.
5. Tampal nilai config ke dalam `firebase-config.js`.

## 2. Aktifkan Authentication

1. Pergi ke `Authentication`.
2. Buka tab `Sign-in method`.
3. Aktifkan `Email/Password`.

## 3. Aktifkan Firestore

1. Pergi ke `Firestore Database`.
2. Create database.
3. Pilih lokasi database.
4. Masukkan rules daripada fail `firestore.rules`.

## 4. Isi Config Dalam Aplikasi

Buka `firebase-config.js`, kemudian tampal nilai daripada Firebase Web App.

Contoh bentuk config:

```js
window.DivisionGraBBOXFirebaseConfig = {
  apiKey: "AIza...",
  authDomain: "nama-project.firebaseapp.com",
  projectId: "nama-project",
  storageBucket: "nama-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef",
};
```

## 5. Cipta Akaun Pentadbir

1. Pergi ke `Authentication` > `Users`.
2. Tambah user pentadbir dengan emel dan password.
3. Salin `User UID`.
4. Pergi ke `Firestore Database`.
5. Buat collection bernama `admins`.
6. Buat document dengan ID yang sama seperti `User UID`.
7. Tambah field:

```text
role: admin
name: Nama Pentadbir
```

## 6. Aliran Pengguna

1. Pengguna daftar akaun.
2. Data masuk ke collection `users` dengan status `pending`.
3. Pentadbir log masuk dan tekan `Sahkan`.
4. Status pengguna bertukar kepada `verified`.
5. Pengguna boleh log masuk dan guna aplikasi.

## 7. Jika Mahu Deploy Ke Firebase Hosting

1. Salin `.firebaserc.example` kepada `.firebaserc`.
2. Tukar `ISI_PROJECT_ID_FIREBASE_DI_SINI` kepada project ID sebenar.
3. Jalankan:

```bash
firebase deploy
```

Jika awak guna GitHub Pages, bahagian ini tidak wajib.

## Nota

Butang `Padam` membuang rekod pengguna dalam Firestore. Untuk membuang akaun Authentication sepenuhnya, gunakan Firebase Console atau backend/admin SDK.

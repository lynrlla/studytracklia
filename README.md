# StudyTrack Lia

**Aplikasi Dashboard Tugas Kuliah Berbasis React**

StudyTrack Lia merupakan aplikasi web sederhana yang dirancang untuk membantu mahasiswa mengelola dan memantau tugas kuliah agar lebih terorganisir.

## Identitas Pengembang

- **Nama:** Lia Nurlaila
- **NIM:** 1247050039
- **Program Studi:** Teknik Informatika
- **Semester:** 5
- **Universitas:** UIN Sunan Gunung Djati Bandung

## Teknologi yang Digunakan

- React
- Vite
- JavaScript
- CSS
- Local Storage

## Fitur Aplikasi

1. **Dashboard:** Menampilkan ringkasan jumlah tugas.
2. **Tambah Tugas:** Menambahkan tugas kuliah beserta mata kuliah dan deadline.
3. **Edit Tugas:** Mengubah informasi tugas.
4. **Hapus Tugas:** Menghapus tugas yang tidak diperlukan.
5. **Pencarian:** Mencari tugas berdasarkan nama tugas atau mata kuliah.
6. **Filter Tugas:** Menampilkan tugas berdasarkan status penyelesaian.
7. **Pengurutan:** Mengurutkan tugas berdasarkan deadline.
8. **Status Tugas:** Menandai tugas yang sudah selesai atau belum selesai.
9. **Profil Saya:** Menyimpan informasi identitas mahasiswa.

## Struktur Proyek

```text
studytracklia/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Sidebar.jsx
│   │   ├── SummaryCard.jsx
│   │   ├── TaskCard.jsx
│   │   ├── TaskForm.jsx
│   │   └── TaskList.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Cara Menjalankan Aplikasi

1. Clone repository ini.
2. Buka folder proyek melalui terminal.
3. Jalankan perintah:

```bash
npm install
```

4. Jalankan aplikasi:

```bash
npm run dev
```

5. Buka alamat lokal yang muncul di terminal.

## Penerapan Konsep React

### 1. React Components
StudyTrack Lia dibangun menggunakan beberapa komponen React yang dipisahkan ke dalam file berbeda, seperti Navbar, Sidebar, SummaryCard, TaskCard, TaskForm, dan TaskList. Pembagian komponen membuat kode lebih terstruktur dan memudahkan penggunaan kembali (*reusable components*).

### 2. Props
Props digunakan untuk mengirimkan data dari komponen induk (*parent*) ke komponen anak (*child*). Contohnya, SummaryCard menerima data berupa judul, nilai, dan deskripsi untuk menampilkan ringkasan tugas pada dashboard.

### 3. State (useState)
State digunakan untuk mengelola data yang dapat berubah selama aplikasi berjalan. Pada StudyTrack Lia, useState digunakan untuk mengelola daftar tugas dan interaksi pengguna seperti pencarian, filter, serta perubahan status tugas.

### 4. Event Handling
Event handling digunakan untuk menangani tindakan pengguna. Contohnya, ketika pengguna menekan tombol tambah, edit, hapus, atau mengubah status tugas, aplikasi menjalankan fungsi yang sesuai.

### 5. Conditional Rendering
Conditional rendering digunakan untuk menampilkan konten berdasarkan kondisi tertentu, misalnya menampilkan pesan ketika belum ada tugas.

### 6. List Rendering
List rendering digunakan untuk menampilkan kumpulan data dari array menggunakan fungsi map(). Setiap elemen diberikan key agar React dapat mengenali setiap item dalam daftar.

## Tujuan Pembuatan

Aplikasi ini dibuat sebagai pemenuhan tugas mata kuliah Pengembangan Aplikasi Web dengan menerapkan konsep Component-Based UI Development menggunakan React.

---

**Dibuat oleh Lia Nurlaila**  
Teknik Informatika | UIN Sunan Gunung Djati Bandung
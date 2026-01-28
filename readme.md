# REMIDIAL PAW - Library System Backend

Proyek ini adalah backend sederhana untuk sistem manajemen perpustakaan yang mencakup fitur manajemen buku dan peminjaman buku berbasis lokasi (Geolocation). Proyek ini menggunakan Node.js, Express, dan Sequelize (MySQL).

**Disusun Oleh:**
* **Nama:** Asyiraaf Nufail
* **NIM:** 20230140079
* **Kelas:** B

---

## 🛠 Teknologi
* **Backend:** Node.js & Express.js
* **Database:** MySQL
* **ORM:** Sequelize
* **Tools:** Postman (untuk testing API)

---

## 🚀 Cara Menjalankan Aplikasi

1.  **Persiapan Database:**
    * Pastikan XAMPP (Apache & MySQL) sudah berjalan.
    * Buat database baru di phpMyAdmin dengan nama: **`db_library_uts`**.
    * *(Tabel akan dibuat otomatis oleh aplikasi).*

2.  **Instalasi:**
    Buka terminal di folder proyek dan jalankan:
    ```bash
    npm install
    ```

3.  **Jalankan Server:**
    ```bash
    npx nodemon app.js
    ```
    Tunggu hingga muncul pesan: *"Server berjalan di http://localhost:3000"*.

---

## 📸 Dokumentasi & Screenshot

Berikut adalah bukti pengujian aplikasi sesuai ketentuan soal.

### 1. Struktur Database
Struktur tabel yang terbentuk otomatis di database `db_library_uts`.

**Tabel Buku (`Books`):**
![Tabel Buku](./screenshots/tabelbuku.png)

**Tabel Peminjaman (`BorrowLogs`):**
![Tabel Peminjaman](./screenshots/tabelpinjam.png)

---

### 2. Tampilan Web (Browser)
Pengujian endpoint Public (`GET /api/books`) melalui browser untuk melihat data JSON.

![Tampilan Web](./screenshots/tampilanweb.png)

---

### 3. Pengujian Fitur (Postman)

#### A. Fitur Admin (Tambah Buku)
Admin menambahkan buku baru dengan Header `x-user-role: admin`.
* **Endpoint:** `POST /api/books`
* **Status:** 201 Created

![Tambah Buku](./screenshots/tambahbuku.png)

#### B. Fitur Public (Cek Detail Buku)
Melihat detail buku berdasarkan ID.
* **Endpoint:** `GET /api/books/:id`

![Cek Buku](./screenshots/cekbuku.png)

#### C. Fitur User (Pinjam Buku + Geolocation)
User meminjam buku dengan mengirimkan koordinat lokasi.
* **Endpoint:** `POST /api/borrow`
* **Header:** `x-user-role: user`, `x-user-id: [ID]`
* **Status:** 201 Created (Stok berkurang & Lokasi tercatat)

![Pinjam Buku](./screenshots/pinjambuku.png)

---

### 4. Pengujian Validasi & Error

**Akses Ditolak (Unauthorized):**
Contoh jika mencoba menghapus/mengakses fitur Admin tanpa Header yang sesuai.
* **Status:** 403 Forbidden

![Akses Ditolak](./screenshots/aksesditolak.png)

---

## 📝 Daftar API Endpoint

| Method | Endpoint | Akses | Header Wajib | Deskripsi |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/api/books` | Public | - | Melihat semua buku |
| `GET` | `/api/books/:id` | Public | - | Melihat detail buku |
| `POST` | `/api/books` | Admin | `x-user-role: admin` | Tambah buku |
| `PUT` | `/api/books/:id` | Admin | `x-user-role: admin` | Edit buku |
| `DELETE` | `/api/books/:id` | Admin | `x-user-role: admin` | Hapus buku |
| `POST` | `/api/borrow` | User | `x-user-role: user` | Pinjam buku |
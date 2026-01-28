const express = require('express');
const app = express();
const db = require('./config/database'); // Import koneksi DB
const routes = require('./routes');      // Import routes yang baru dibuat

// Middleware untuk membaca JSON dari body request
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Menggunakan routes dengan prefix /api
// Jadi alamatnya nanti: http://localhost:3000/api/books
app.use('/api', routes);

// Sinkronisasi Database & Jalankan Server
const PORT = process.env.PORT || 3000;

// db.sync({ force: false }) artinya: Buat tabel jika belum ada. 
// Jika tabel sudah ada, jangan dihapus datanya.
db.sync({ force: false }) 
    .then(() => {
        console.log('Database terhubung & Tabel berhasil disinkronisasi.');
        app.listen(PORT, () => {
            console.log(`Server berjalan di http://localhost:${PORT}`);
        });
    })
    .catch((err) => {
        console.error('Gagal koneksi ke database:', err);
    });
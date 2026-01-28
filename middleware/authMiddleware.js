// Middleware untuk mengecek apakah yang request adalah ADMIN
const verifyAdmin = (req, res, next) => {
    // Mengambil nilai dari header x-user-role
    const role = req.headers['x-user-role'];

    // Cek sesuai logika soal: Jika role admin, boleh lanjut
    if (role === 'admin') {
        next(); // Lanjut ke controller
    } else {
        // Jika bukan admin, tolak akses
        res.status(403).json({
            message: 'Akses Ditolak: Khusus Admin (Header x-user-role: admin diperlukan)'
        });
    }
};

// Middleware untuk mengecek apakah yang request adalah USER
const verifyUser = (req, res, next) => {
    const role = req.headers['x-user-role'];
    const userId = req.headers['x-user-id']; // Diperlukan untuk mencatat log peminjaman

    // Cek role user dan pastikan userId dikirim
    if (role === 'user' && userId) {
        // Kita simpan userId ke dalam request agar bisa dipakai di controller nanti
        req.userId = userId; 
        next();
    } else {
        res.status(403).json({
            message: 'Akses Ditolak: Khusus User (Header x-user-role: user & x-user-id diperlukan)'
        });
    }
};

module.exports = { verifyAdmin, verifyUser };
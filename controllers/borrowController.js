const { Book, BorrowLog, db } = require('../models');

const borrowBook = async (req, res) => {
    // Memulai Transaction Sequelize
    // Gunanya: Jika ada satu proses gagal, semua perubahan dibatalkan (Rollback)
    const t = await db.transaction();

    try {
        // 1. Ambil data dari User (via Middleware & Body)
        const userId = req.userId; // Didapat dari middleware verifyUser
        const { bookId, latitude, longitude } = req.body;

        // Validasi Input Lokasi
        if (!latitude || !longitude) {
            await t.rollback();
            return res.status(400).json({ message: 'Lokasi (latitude & longitude) wajib dikirim!' });
        }

        // 2. Cari Buku berdasarkan ID
        const book = await Book.findByPk(bookId, { transaction: t });

        // Cek apakah buku ada?
        if (!book) {
            await t.rollback();
            return res.status(404).json({ message: 'Buku tidak ditemukan' });
        }

        // 3. Cek Stok Buku
        if (book.stock < 1) {
            await t.rollback();
            return res.status(400).json({ message: 'Stok buku habis' });
        }

        // 4. Kurangi Stok Buku
        await book.update({ stock: book.stock - 1 }, { transaction: t });

        // 5. Catat Log Peminjaman (Termasuk Koordinat)
        const newLog = await BorrowLog.create({
            userId,
            bookId,
            latitude,
            longitude,
            borrowDate: new Date()
        }, { transaction: t });

        // Jika semua lancar, simpan perubahan permanen
        await t.commit();

        res.status(201).json({
            message: 'Peminjaman berhasil dicatat',
            data: {
                book: book.title,
                sisaStok: book.stock,
                lokasi: { latitude, longitude },
                logId: newLog.id
            }
        });

    } catch (error) {
        // Jika ada error, batalkan semua perubahan DB
        await t.rollback();
        res.status(500).json({ message: 'Gagal meminjam buku', error: error.message });
    }
};

module.exports = { borrowBook };
const { Book } = require('../models'); // Import model Book

// 1. GET Semua Buku (Public)
const getAllBooks = async (req, res) => {
    try {
        const books = await Book.findAll();
        res.status(200).json({
            message: 'Berhasil mengambil data buku',
            data: books
        });
    } catch (error) {
        res.status(500).json({ message: 'Terjadi kesalahan server', error: error.message });
    }
};

// 2. GET Detail Buku by ID (Public)
const getBookById = async (req, res) => {
    try {
        const { id } = req.params;
        const book = await Book.findByPk(id);

        if (!book) {
            return res.status(404).json({ message: 'Buku tidak ditemukan' });
        }

        res.status(200).json({
            message: 'Detail buku ditemukan',
            data: book
        });
    } catch (error) {
        res.status(500).json({ message: 'Terjadi kesalahan server', error: error.message });
    }
};

// 3. POST Tambah Buku (Admin Only)
const createBook = async (req, res) => {
    try {
        const { title, author, stock } = req.body;

        // Validasi Sederhana (Sesuai Soal)
        if (!title || !author) {
            return res.status(400).json({ message: 'Title dan Author tidak boleh kosong' });
        }

        const newBook = await Book.create({
            title,
            author,
            stock: stock || 0 // Default 0 jika tidak diisi
        });

        res.status(201).json({
            message: 'Buku berhasil ditambahkan',
            data: newBook
        });
    } catch (error) {
        res.status(500).json({ message: 'Gagal menambah buku', error: error.message });
    }
};

// 4. PUT Update Buku (Admin Only)
const updateBook = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, author, stock } = req.body;

        const book = await Book.findByPk(id);
        if (!book) {
            return res.status(404).json({ message: 'Buku tidak ditemukan' });
        }

        // Update data
        await book.update({
            title: title || book.title,     // Pakai data lama jika input kosong
            author: author || book.author,
            stock: stock !== undefined ? stock : book.stock
        });

        res.status(200).json({
            message: 'Buku berhasil diupdate',
            data: book
        });
    } catch (error) {
        res.status(500).json({ message: 'Gagal update buku', error: error.message });
    }
};

// 5. DELETE Hapus Buku (Admin Only)
const deleteBook = async (req, res) => {
    try {
        const { id } = req.params;
        const book = await Book.findByPk(id);

        if (!book) {
            return res.status(404).json({ message: 'Buku tidak ditemukan' });
        }

        await book.destroy();

        res.status(200).json({ message: 'Buku berhasil dihapus' });
    } catch (error) {
        res.status(500).json({ message: 'Gagal menghapus buku', error: error.message });
    }
};

module.exports = {
    getAllBooks,
    getBookById,
    createBook,
    updateBook,
    deleteBook
};
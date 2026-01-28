const express = require('express');
const router = express.Router();

// Import Controller
const bookController = require('../controllers/bookController');
const borrowController = require('../controllers/borrowController');

// Import Middleware
const { verifyAdmin, verifyUser } = require('../middleware/authMiddleware');

// === PUBLIC ROUTES (Bisa diakses siapa saja) ===
router.get('/books', bookController.getAllBooks);       // Melihat semua buku [cite: 60]
router.get('/books/:id', bookController.getBookById);   // Detail buku [cite: 61]

// === ADMIN ROUTES (Wajib Header x-user-role: admin) ===
// Middleware 'verifyAdmin' dipasang sebelum masuk ke controller
router.post('/books', verifyAdmin, bookController.createBook);       // Tambah buku [cite: 65]
router.put('/books/:id', verifyAdmin, bookController.updateBook);    // Update buku [cite: 65]
router.delete('/books/:id', verifyAdmin, bookController.deleteBook); // Hapus buku [cite: 65]

// === USER ROUTES (Wajib Header x-user-role: user & x-user-id) ===
router.post('/borrow', verifyUser, borrowController.borrowBook);     // Meminjam buku [cite: 67]

module.exports = router;
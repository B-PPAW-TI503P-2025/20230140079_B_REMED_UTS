const Book = require('./Book');
const BorrowLog = require('./BorrowLog');
const db = require('../config/database');

// 1. Relasi: Satu Buku bisa memiliki banyak riwayat peminjaman
Book.hasMany(BorrowLog, {
    foreignKey: 'bookId', 
    onDelete: 'CASCADE'  
});

// 2. Relasi: Setiap log peminjaman adalah milik satu Buku tertentu
BorrowLog.belongsTo(Book, {
    foreignKey: 'bookId'
});

// -----------------------------------

module.exports = {
    db,
    Book,
    BorrowLog
};
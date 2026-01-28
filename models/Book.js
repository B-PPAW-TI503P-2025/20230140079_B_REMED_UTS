const { DataTypes } = require('sequelize');
const db = require('../config/database');

const Book = db.define('Book', {
    title: {
        type: DataTypes.STRING,
        allowNull: false 
    },
    author: {
        type: DataTypes.STRING,
        allowNull: false
    },
    stock: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    }
}, {
    freezeTableName: true
});

module.exports = Book;
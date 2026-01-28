const { Sequelize } = require('sequelize');

const db = new Sequelize('db_library', 'root', '', {
    host: 'localhost',
    dialect: 'mysql',
});

module.exports = db;
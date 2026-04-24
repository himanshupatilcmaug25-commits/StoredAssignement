const { Sequelize, DataTypes } = require('sequelize');
const dotenv = require('dotenv');

dotenv.config();

const sequelize = new Sequelize(
  process.env.DB_NAME || 'store_rating_db',
  process.env.DB_USER || 'root',
  process.env.DB_PASSWORD || 'cdac',
  {
    host: process.env.DB_HOST || 'localhost',
    dialect: 'mysql',
    logging: false, // Turn off query logging for cleaner console
  }
);

module.exports = { sequelize, DataTypes };

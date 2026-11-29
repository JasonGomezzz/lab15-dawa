const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Category = sequelize.define('Category', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  nombre: {
    type: DataTypes.STRING(60),
    allowNull: false,
    validate: { notEmpty: true }
  }
}, {
  tableName: 'categories',
  timestamps: true,
  indexes: [{ name: 'categories_nombre_unique', unique: true, fields: ['nombre'] }]
});

module.exports = Category;

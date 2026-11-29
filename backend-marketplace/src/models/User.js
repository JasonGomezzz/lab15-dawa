const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const User = sequelize.define('User', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  nombre: {
    type: DataTypes.STRING(80),
    allowNull: false,
    validate: { notEmpty: true }
  },
  email: {
    type: DataTypes.STRING(120),
    allowNull: false,
    validate: { isEmail: true }
  },
  password: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  roleId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: 'RoleId'
  }
}, {
  tableName: 'users',
  timestamps: true,
  indexes: [{ name: 'users_email_unique', unique: true, fields: ['email'] }],
  // El hash nunca sale en las consultas normales
  defaultScope: { attributes: { exclude: ['password'] } },
  scopes: { withPassword: { attributes: { include: ['password'] } } }
});

module.exports = User;

const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Role = sequelize.define('Role', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  nombre: {
    type: DataTypes.STRING(20),
    allowNull: false
  }
}, {
  tableName: 'roles',
  timestamps: false,
  // Índice con nombre fijo: con `unique: true` en el campo, sync({ alter }) lo duplica en cada arranque
  indexes: [{ name: 'roles_nombre_unique', unique: true, fields: ['nombre'] }]
});

Role.ADMIN = 'ADMIN';
Role.CUSTOMER = 'CUSTOMER';

module.exports = Role;

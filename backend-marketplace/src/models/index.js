const sequelize = require('../config/database');
const Role = require('./Role');
const User = require('./User');
const Category = require('./Category');
const Product = require('./Product');

// Un rol tiene muchos usuarios; no se puede borrar un rol en uso
Role.hasMany(User, { foreignKey: 'roleId' });
User.belongsTo(Role, { foreignKey: 'roleId', as: 'role', onDelete: 'RESTRICT' });

// Si se borra una categoría, sus productos quedan sin categoría
Category.hasMany(Product, { foreignKey: 'categoryId', as: 'products' });
Product.belongsTo(Category, { foreignKey: 'categoryId', as: 'category', onDelete: 'SET NULL' });

module.exports = { sequelize, Role, User, Category, Product };

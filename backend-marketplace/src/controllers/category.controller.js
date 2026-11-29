const { Category } = require('../models');
const { ok, fail } = require('../utils/response');

exports.getAllCategories = async (req, res) => {
  try {
    const categories = await Category.findAll({
      attributes: ['id', 'nombre'],
      order: [['nombre', 'ASC']]
    });
    return ok(res, 'Categorías obtenidas correctamente', categories);
  } catch (error) {
    console.error('Error al obtener categorías:', error);
    return fail(res, 500, 'Error al obtener categorías');
  }
};

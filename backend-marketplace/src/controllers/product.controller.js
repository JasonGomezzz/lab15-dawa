const { Product, Category } = require('../models');
const { isHttpUrl, toPositiveInt } = require('../utils/validators');

const withCategory = { model: Category, as: 'category', attributes: ['id', 'nombre'] };

/*
  Lee y valida solo los campos permitidos del body.
  `partial` = true para PUT: los campos ausentes no se tocan.
  Devuelve { data } o { error }.
*/
const parseProductBody = async (body = {}, partial = false) => {
  const data = {};
  const { nombre, precio, descripcion, imageUrl, categoryId } = body;

  if (nombre !== undefined || !partial) {
    if (typeof nombre !== 'string' || !nombre.trim()) {
      return { error: 'Nombre y precio son requeridos' };
    }
    if (nombre.trim().length > 100) {
      return { error: 'El nombre no puede superar los 100 caracteres' };
    }
    data.nombre = nombre.trim();
  }

  if (precio !== undefined || !partial) {
    if (precio === undefined || precio === null || precio === '') {
      return { error: 'Nombre y precio son requeridos' };
    }
    if (Number.isNaN(Number(precio)) || Number(precio) <= 0) {
      return { error: 'El precio debe ser mayor a 0' };
    }
    data.precio = Number(precio);
  }

  if (descripcion !== undefined) {
    data.descripcion = descripcion ? String(descripcion).trim() : null;
  }

  if (imageUrl !== undefined) {
    if (imageUrl && !isHttpUrl(imageUrl)) {
      return { error: 'La URL de la imagen debe empezar con http:// o https://' };
    }
    data.imageUrl = imageUrl || null;
  }

  if (categoryId !== undefined) {
    if (categoryId === null || categoryId === '') {
      data.categoryId = null;
    } else {
      const id = toPositiveInt(categoryId);
      if (!id || !(await Category.findByPk(id))) {
        return { error: 'La categoría indicada no existe' };
      }
      data.categoryId = id;
    }
  }

  return { data };
};

exports.getAllProducts = async (req, res) => {
  try {
    const where = {};
    if (req.query.categoryId !== undefined) {
      const categoryId = toPositiveInt(req.query.categoryId);
      if (!categoryId) {
        return res.status(400).json({
          success: false,
          message: 'categoryId debe ser un número entero positivo',
          data: null
        });
      }
      where.categoryId = categoryId;
    }

    const products = await Product.findAll({ where, include: [withCategory], order: [['id', 'ASC']] });
    res.json({
      success: true,
      message: 'Productos obtenidos correctamente',
      data: products
    });
  } catch (error) {
    console.error('Error al obtener productos:', error);
    res.status(500).json({
      success: false,
      message: 'Error al obtener productos',
      data: null
    });
  }
};

exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id, { include: [withCategory] });

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Producto no encontrado',
        data: null
      });
    }

    res.json({
      success: true,
      message: 'Producto obtenido correctamente',
      data: product
    });
  } catch (error) {
    console.error('Error al obtener producto:', error);
    res.status(500).json({
      success: false,
      message: 'Error al obtener producto',
      data: null
    });
  }
};

exports.createProduct = async (req, res) => {
  try {
    const { data, error } = await parseProductBody(req.body, false);
    if (error) {
      return res.status(400).json({ success: false, message: error, data: null });
    }

    const created = await Product.create(data);
    const product = await Product.findByPk(created.id, { include: [withCategory] });

    res.status(201).json({
      success: true,
      message: 'Producto creado correctamente',
      data: product
    });
  } catch (error) {
    console.error('Error al crear producto:', error);
    res.status(500).json({
      success: false,
      message: 'Error al crear producto',
      data: null
    });
  }
};

exports.updateProduct = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Producto no encontrado',
        data: null
      });
    }

    const { data, error } = await parseProductBody(req.body, true);
    if (error) {
      return res.status(400).json({ success: false, message: error, data: null });
    }

    await product.update(data);
    await product.reload({ include: [withCategory] });

    res.json({
      success: true,
      message: 'Producto actualizado correctamente',
      data: product
    });
  } catch (error) {
    console.error('Error al actualizar producto:', error);
    res.status(500).json({
      success: false,
      message: 'Error al actualizar producto',
      data: null
    });
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Producto no encontrado',
        data: null
      });
    }

    await product.destroy();

    res.json({
      success: true,
      message: 'Producto eliminado correctamente',
      data: null
    });
  } catch (error) {
    console.error('Error al eliminar producto:', error);
    res.status(500).json({
      success: false,
      message: 'Error al eliminar producto',
      data: null
    });
  }
};

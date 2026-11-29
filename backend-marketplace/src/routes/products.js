const express = require('express');
const router = express.Router();
const productController = require('../controllers/product.controller');
const { authenticate, authorize } = require('../middlewares/auth');

// Lectura: cualquier usuario con sesión (CUSTOMER o ADMIN)
router.get('/', authenticate, productController.getAllProducts);
router.get('/:id', authenticate, productController.getProductById);

// Escritura: solo ADMIN
router.post('/', authenticate, authorize('ADMIN'), productController.createProduct);
router.put('/:id', authenticate, authorize('ADMIN'), productController.updateProduct);
router.delete('/:id', authenticate, authorize('ADMIN'), productController.deleteProduct);

module.exports = router;

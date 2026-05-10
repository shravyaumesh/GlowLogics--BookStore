const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const { protect, isAdmin } = require('../middleware/authMiddleware');
const multer = require('multer');

const upload = multer({ dest: 'uploads/' });

// GET /api/products -> Fetch all products (Public)
router.get('/', productController.getProducts);

// POST /api/products -> Add a new product (Protected - Admins only)
router.post('/', upload.single('image'), protect, isAdmin, productController.createProduct);

// NEW: GET /api/products/:id -> Fetch single product (Public)
router.get('/:id', productController.getProductById);

// NEW: PUT /api/products/:id -> Update a product (Protected - Admins only)
router.put('/:id', protect, isAdmin, productController.updateProduct);

// NEW: DELETE /api/products/:id -> Delete a product (Protected - Admins only)
router.delete('/:id', protect, isAdmin, productController.deleteProduct);

module.exports = router;
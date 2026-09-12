const express = require('express');

const {
    createProduct,
    getAllProduct,
    productById,
    updateProductController,
    lowOnStock
} = require('../controllers/productController');

const authMiddleware = require('../middlewares/authMiddleware');
const requireRole = require('../middlewares/requireRole');

const router = express.Router();


// Create product - Admin only
router.post(
    '/',
    authMiddleware,
    requireRole('admin'),
    createProduct
);


// Get all products
router.get(
    '/allproduct',
    getAllProduct
);


// Get product by ID
router.get(
    '/:id',
    productById
);


// Update product quantity
router.patch(
    '/:id',
    authMiddleware,
    requireRole('admin'),
    updateProductController
);


// Get low-stock products
router.get(
    '/low-stock',
    lowOnStock
);


module.exports = router;
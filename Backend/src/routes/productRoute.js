const express = require('express');

const {
    createProduct,
    getAllProduct,
    productById,
    updateQuantity,
    lowOnStock
} = require('../controllers/productController');

const authMiddleware = require('../middlewares/authMiddleware');
const requireRole = require('../middlewares/requireRole');

const router = express.Router();

router.post(
    '/',
    authMiddleware,
    requireRole('admin'),
    createProduct
);

router.get(
    '/allproduct',
    getAllProduct
);

router.get(
    '/product/:id',
    productById
);

router.patch('/product/:id', updateQuantity)
router.get('/low-stock', lowOnStock);

module.exports = router;
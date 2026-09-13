const express = require('express');

const {
    createProductController,
    getAllProduct,
    productById,
    updateProductController,
    lowOnStock
} = require('../controllers/productController');

const authMiddleware = require('../middlewares/authMiddleware');
const requireRole = require('../middlewares/requireRole');

const router = express.Router();

router.post(
    '/addproduct',
    authMiddleware,
    requireRole('admin'),
    createProductController
);

router.get(
    '/allproduct',
    getAllProduct
);

router.get(
    '/low-stock',
    authMiddleware,
    requireRole('admin'),
    lowOnStock
);

router.get(
    '/:id',
    productById
);

router.patch(
    '/:id',
    authMiddleware,
    requireRole('admin'),
    updateProductController
);

module.exports = router;
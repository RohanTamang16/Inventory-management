const express = require('express')
const { createProduct } = require('../controllers/productController')
const authMiddleware = require('../middlewares/authMiddleware')
const requireRole = require('../middlewares/requireRole')

const router = express.Router()

router.post('/', authMiddleware, requireRole('admin'), createProduct)

module.exports = router
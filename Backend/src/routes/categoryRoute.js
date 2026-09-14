const express = require('express')
const { createCategory, getAllCategories } = require('../controllers/categoryController')
const authMiddleware = require('../middlewares/authMiddleware')
const requireRole = require('../middlewares/requireRole')

const router = express.Router()

router.post('/addcategory', authMiddleware, requireRole('admin'), createCategory)
router.get('/', authMiddleware, getAllCategories) // any logged-in user can view

module.exports = router
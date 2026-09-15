const express = require('express')
const { createCategory, getAllCategories } = require('../controllers/categoryController')
const authMiddleware = require('../middlewares/authMiddleware')
const requireRole = require('../middlewares/requireRole')

const router = express.Router()

// POST - Seller creates a category (only sellers)
router.post(
    '/addcategory', 
    authMiddleware, 
    requireRole('seller'), 
    createCategory
)

// GET - Seller retrieves their own categories (only sellers)
router.get(
    '/', 
    authMiddleware, 
    requireRole('seller'), 
    getAllCategories
)

module.exports = router
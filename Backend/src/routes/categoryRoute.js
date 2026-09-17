const express = require('express')
const { createCategory, getAllCategories } = require('../controllers/categoryController')
const authMiddleware = require('../middlewares/authMiddleware')
const requireRole = require('../middlewares/requireRole')

const router = express.Router()

// POST - Any authenticated seller can create a global category
router.post(
    '/addcategory', 
    authMiddleware, 
    requireRole('seller'), 
    createCategory
)

// GET - Any authenticated seller can view all global categories
router.get(
    '/getcategory', 
    authMiddleware, 
    requireRole('seller'), 
    getAllCategories
)

module.exports = router
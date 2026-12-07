const express = require('express')
const {
    createCategory,
    getAllCategories,
    renameCategory,
    deleteCategory
} = require('../controllers/categoryController')
const authMiddleware = require('../middlewares/authMiddleware')
const requireRole = require('../middlewares/requireRole')

const router = express.Router()

// POST - sellers (and admins) can create a global category
router.post(
    '/addcategory',
    authMiddleware,
    requireRole('seller', 'admin'),
    createCategory
)

// GET - sellers need the list for the product form, admins for the categories page
router.get(
    '/getcategory',
    authMiddleware,
    requireRole('seller', 'admin'),
    getAllCategories
)

// PATCH - admin renames a category
router.patch(
    '/:id',
    authMiddleware,
    requireRole('admin'),
    renameCategory
)

// DELETE - admin deletes an unused category
router.delete(
    '/:id',
    authMiddleware,
    requireRole('admin'),
    deleteCategory
)

module.exports = router
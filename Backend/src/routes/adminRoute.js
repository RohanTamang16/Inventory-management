// routes/admin.routes.js
const express = require('express')
const authMiddleware = require('../middlewares/authMiddleware')
const requireRole = require('../middlewares/requireRole')
const { getDashboard } = require('../controllers/adminController')

const router = express.Router()

router.get('/dashboard', authMiddleware, requireRole('admin'), getDashboard)

module.exports = router
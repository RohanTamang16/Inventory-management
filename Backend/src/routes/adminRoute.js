const express = require('express');

const authMiddleware = require('../middlewares/authMiddleware');
const requireRole = require('../middlewares/requireRole');

const {
    createAdmin,
    getDashboard
} = require('../controllers/adminController');

const router = express.Router();


// Create admin
router.post('/signup', createAdmin);


// Admin dashboard
router.get(
    '/dashboard',
    authMiddleware,
    requireRole('admin'),
    getDashboard
);


module.exports = router;
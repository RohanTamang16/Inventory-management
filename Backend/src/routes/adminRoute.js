const express = require('express');

const authMiddleware = require('../middlewares/authMiddleware');
const requireRole = require('../middlewares/requireRole');
const validateUser = require('../middlewares/userValidation');
const validateLogin = require('../middlewares/loginValidation');

const {
    createAdmin,
    getDashboard,
    AdminLogin
} = require('../controllers/adminController');

const { getAdminStats } = require('../controllers/dashboardController');
const { getNotifications } = require('../controllers/notificationController');

const router = express.Router();


// Create admin
router.post('/signup', validateUser, createAdmin);

// login admin
router.post('/login', validateLogin, AdminLogin);


// Admin dashboard
router.get(
    '/dashboard',
    authMiddleware,
    requireRole('admin'),
    getDashboard
);

// Admin dashboard numbers (cards, recent orders, stock alerts)
router.get(
    '/stats',
    authMiddleware,
    requireRole('admin'),
    getAdminStats
);

router.get(
    '/notifications',
    authMiddleware,
    requireRole('admin'),
    getNotifications
);

module.exports = router;
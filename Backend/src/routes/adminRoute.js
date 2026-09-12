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

const router = express.Router();


// Create admin
router.post('/signup', validateUser, createAdmin);

// login admin
router.post('/login',validateLogin,  AdminLogin)


// Admin dashboard
router.get(
    '/dashboard',
    authMiddleware,
    requireRole('admin'),
    getDashboard
);


module.exports = router;
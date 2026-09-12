const express = require('express');

const {
    createUser,
    getUserByEmail,
    getMe
} = require('../controllers/userController');

const loginUser = require('../controllers/loginController');

const validateUser = require('../middlewares/userValidation');
const validateLogin = require('../middlewares/loginValidation');

const authMiddleware = require('../middlewares/authMiddleware');

const router = express.Router();


// ================================
// User Signup
// ================================

router.post(
    '/signup',
    validateUser,
    createUser
);


// ================================
// Login
// ================================

router.post(
    '/login',
    validateLogin,
    loginUser
);


// ================================
// Get Logged-in User
// ================================

router.get(
    '/me',
    authMiddleware,
    getMe
);


// ================================
// Get User By Email
// ================================

router.get(
    '/:email',
    getUserByEmail
);


module.exports = router;
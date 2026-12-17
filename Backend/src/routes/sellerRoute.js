const express = require('express');

const {
    createSeller,
    loginSeller,
    getDashboardStats
} = require('../controllers/sellerController');

const authMiddleware = require('../middlewares/authMiddleware')
const requireRole = require('../middlewares/requireRole')

const router = express.Router();


// ===============================
// SELLER SIGNUP
// ===============================
router.post(
    '/signup',
    createSeller
);


// ===============================
// SELLER LOGIN
// ===============================
router.post(
    '/login',
    loginSeller
);

router.get('/stats', authMiddleware, requireRole('seller'), getDashboardStats);


module.exports = router;
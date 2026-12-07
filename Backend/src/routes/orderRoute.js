const express = require('express');

const {
    checkout,
    getMyOrders,
    getAdminOrders,
    changeOrderStatus
} = require('../controllers/orderController');

const authMiddleware = require('../middlewares/authMiddleware');
const requireRole = require('../middlewares/requireRole');

const router = express.Router();

// every order route needs a logged-in user
router.use(authMiddleware);

// ---------- ADMIN ----------
router.get('/admin/all', requireRole('admin'), getAdminOrders);
router.patch('/admin/:id/status', requireRole('admin'), changeOrderStatus);

// ---------- CUSTOMER ----------
router.post('/', requireRole('user'), checkout);
router.get('/', requireRole('user'), getMyOrders);

module.exports = router;
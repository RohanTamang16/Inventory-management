const express = require('express');

const {
    getCart,
    addToCart,
    updateCartItem,
    removeCartItem,
    clearCartItems
} = require('../controllers/cartController');

const authMiddleware = require('../middlewares/authMiddleware');
const requireRole = require('../middlewares/requireRole');

const router = express.Router();

// Every cart route needs a logged-in customer
router.use(authMiddleware, requireRole('user'));

router.get('/', getCart);                       // view cart
router.post('/', addToCart);                    // add item
router.delete('/', clearCartItems);             // empty the cart
router.patch('/:productId', updateCartItem);   // change quantity
router.delete('/:productId', removeCartItem);  // remove one item

module.exports = router;
const express = require('express');

const {
    createSeller,
    loginSeller
} = require('../controllers/sellerController');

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


module.exports = router;
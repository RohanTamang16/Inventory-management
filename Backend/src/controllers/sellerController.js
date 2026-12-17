const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const {
    findUserByEmailAndRole,
    createUserService,
} = require('../models/userModel');
const {
    getSellerStats,
    getSellerRecentProducts
} = require('../models/sellerModel');

const handleResponse = require('../middlewares/handleResponse');

// ===============================
// SELLER SIGNUP
// ===============================
const createSeller = async (req, res, next) => {

    const {
        name,
        email,
        phone_number,
        password
    } = req.body;

    try {

        // Check if seller already exists with this email AND 'seller' role
        const existingSeller = await findUserByEmailAndRole(email, 'seller');

        if (existingSeller) {
            return handleResponse(
                res,
                409,
                "Seller with this email already exists"
            );
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newSeller = await createUserService(
            name,
            email,
            phone_number,
            hashedPassword,
            'seller'
        );

        const {
            password_hash,
            ...safeSeller
        } = newSeller;

        handleResponse(
            res,
            201,
            "Seller account created successfully",
            safeSeller
        );

    } catch (error) {
        next(error);
    }
};

// ===============================
// SELLER LOGIN
// ===============================
const loginSeller = async (req, res, next) => {

    const {
        email,
        password
    } = req.body;

    try {

        const seller = await findUserByEmailAndRole(email, 'seller');

        if (!seller) {
            return handleResponse(
                res,
                401,
                "Invalid email or password"
            );
        }

        const passwordMatch = await bcrypt.compare(
            password,
            seller.password_hash
        );

        if (!passwordMatch) {
            return handleResponse(
                res,
                401,
                "Invalid email or password"
            );
        }

        const token = jwt.sign(
            {
                id: seller.id,
                role: seller.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: '1d'
            }
        );

        const {
            password_hash,
            ...safeSeller
        } = seller;

        handleResponse(
            res,
            200,
            "Seller login successful",
            {
                seller: safeSeller,
                token
            }
        );

    } catch (error) {
        next(error);
    }
};

// supplier dashboard

const getDashboardStats = async (req, res, next) => {
    try {
        const [stats, recent_products] = await Promise.all([
            getSellerStats(req.user.id),
            getSellerRecentProducts(req.user.id, 5)
        ]);

        handleResponse(res, 200, "Dashboard data fetched", {
            stats,
            recent_products
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    createSeller,
    loginSeller,
    getDashboardStats
};
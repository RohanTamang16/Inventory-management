const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const pool = require('../database/db');

const {
    findUserByEmailAndRole,
    createUserService
} = require('../models/userModel');

const handleResponse = require('../middlewares/handleResponse');

// ===============================
// USER SIGNUP
// ===============================
const createUser = async (req, res, next) => {

    const {
        name,
        email,
        phone_number,
        password
    } = req.body;

    try {
        // Check if user already exists with this email AND 'user' role
        const existingUser = await findUserByEmailAndRole(email, 'user');

        if (existingUser) {
            return handleResponse(
                res,
                409,
                "User with this email already exists"
            );
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = await createUserService(
            name,
            email,
            phone_number,
            hashedPassword,
            'user'
        );

        const {
            password_hash,
            ...safeUser
        } = newUser;

        handleResponse(
            res,
            201,
            "User account created successfully",
            safeUser
        );

    } catch (error) {
        next(error);
    }
};

// ===============================
// USER LOGIN
// ===============================
const loginUser = async (req, res, next) => {

    const {
        email,
        password
    } = req.body;

    try {

        const user = await findUserByEmailAndRole(email, 'user');

        if (!user) {
            return handleResponse(
                res,
                401,
                "Invalid email or password"
            );
        }

        const passwordMatch = await bcrypt.compare(
            password,
            user.password_hash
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
                id: user.id,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: '1d'
            }
        );

        const {
            password_hash,
            ...safeUser
        } = user;

        handleResponse(
            res,
            200,
            "User login successful",
            {
                user: safeUser,
                token
            }
        );

    } catch (error) {
        next(error);
    }
};

// ===============================
// GET LOGGED-IN USER (Get Me)
// ===============================
const getMe = async (req, res, next) => {
    try {
        const userId = req.user.id; // from authMiddleware

        const result = await pool.query(
            `SELECT id, name, email, phone_number, role, created_at FROM users WHERE id = $1`,
            [userId]
        );

        if (!result.rows[0]) {
            return handleResponse(res, 404, "User not found");
        }

        handleResponse(res, 200, "User retrieved", result.rows[0]);

    } catch (error) {
        next(error);
    }
};

// ===============================
// GET USER BY EMAIL
// ===============================
const getUserByEmail = async (req, res, next) => {
    try {
        const { email } = req.params;

        const result = await pool.query(
            `SELECT id, name, email, phone_number, role, created_at FROM users WHERE email = $1`,
            [email]
        );

        if (!result.rows.length) {
            return handleResponse(res, 404, "User not found");
        }

        handleResponse(res, 200, "Users retrieved", result.rows);

    } catch (error) {
        next(error);
    }
};

module.exports = {
    createUser,
    loginUser,
    getMe,
    getUserByEmail
};
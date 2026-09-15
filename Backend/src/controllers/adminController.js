const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const {
    createUserService,
    findUserByEmailAndRole
} = require("../models/userModel");

const handleResponse = require("../middlewares/handleResponse");

// ===============================
// CREATE ADMIN
// ===============================
const createAdmin = async (req, res, next) => {
    const {
        name,
        email,
        phone_number,
        password
    } = req.body;

    try {
        // Check if admin already exists with this email
        const existingAdmin = await findUserByEmailAndRole(email, "admin");

        if (existingAdmin) {
            return handleResponse(
                res,
                409,
                "Admin with this email already exists"
            );
        }

        // Hash the password
        const hashedPassword = await bcrypt.hash(password, 10);

        const newAdmin = await createUserService(
            name,
            email,
            phone_number,
            hashedPassword,
            "admin"
        );

        const {
            password_hash,
            ...safeAdmin
        } = newAdmin;

        return res.status(201).json({
            status: 201,
            message: "Admin created successfully",
            data: safeAdmin
        });

    } catch (error) {
        next(error);
    }
};

// ===============================
// ADMIN LOGIN
// ===============================
const AdminLogin = async (req, res, next) => {
    try {
        const {
            email,
            password
        } = req.body;

        // Check input
        if (!email || !password) {
            return handleResponse(res, 400, "Email and password are required");
        }

        // Find admin by email and role
        const admin = await findUserByEmailAndRole(email, "admin");

        if (!admin) {
            return handleResponse(res, 401, "Invalid admin credentials");
        }

        // Compare password
        const isPasswordValid = await bcrypt.compare(
            password,
            admin.password_hash
        );

        if (!isPasswordValid) {
            return handleResponse(res, 401, "Invalid admin credentials");
        }

        // Create JWT
        const token = jwt.sign(
            {
                id: admin.id,
                email: admin.email,
                role: admin.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1d"
            }
        );

        // Send response
        return res.status(200).json({
            status: 200,
            message: "Admin login successful",
            token: token,
            user: {
                id: admin.id,
                name: admin.name,
                email: admin.email,
                phone_number: admin.phone_number,
                role: admin.role
            }
        });

    } catch (error) {
        console.error("Admin login error:", error);
        next(error);
    }
};

// ===============================
// ADMIN DASHBOARD
// ===============================
const getDashboard = async (req, res) => {
    return res.status(200).json({
        status: 200,
        message: `Welcome, admin ${req.user.email}`
    });
};

module.exports = {
    createAdmin,
    AdminLogin,
    getDashboard
};
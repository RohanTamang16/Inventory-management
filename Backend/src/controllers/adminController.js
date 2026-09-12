const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const {
    createUserService,
    findAdminByEmail
} = require("../models/userModel");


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
        const newAdmin = await createUserService(
            name,
            email,
            phone_number,
            password,
            "admin"
        );

        return res.status(201).json({
            status: 201,
            message: "Admin created successfully",
            data: newAdmin
        });

    } catch (error) {
        next(error);
    }
};


// ===============================
// ADMIN LOGIN
// ===============================
const AdminLogin = async (req, res) => {
    try {
        const {
            email,
            password
        } = req.body;

        // Check input
        if (!email || !password) {
            return res.status(400).json({
                status: 400,
                message: "Email and password are required"
            });
        }

        // Find admin by email
        const admin = await findAdminByEmail(email);

        if (!admin) {
            return res.status(401).json({
                status: 401,
                message: "Invalid admin credentials"
            });
        }

        // Compare password
        const isPasswordValid = await bcrypt.compare(
            password,
            admin.password_hash
        );

        if (!isPasswordValid) {
            return res.status(401).json({
                status: 401,
                message: "Invalid admin credentials"
            });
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

        return res.status(500).json({
            status: 500,
            message: "Internal server error"
        });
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
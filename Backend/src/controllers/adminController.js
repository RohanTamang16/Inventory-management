// controllers/adminController.js

const {
    createUserService
} = require('../models/userModel');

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
            'admin'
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


const getDashboard = async (req, res) => {
    res.status(200).json({
        status: 200,
        message: `Welcome, admin ${req.user.email}`,
    });
};


module.exports = {
    createAdmin,
    getDashboard
};
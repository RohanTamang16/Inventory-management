const { createUserService, findUserByEmail } = require('../models/userModel')
const handleResponse = require('../middlewares/handleResponse')

const createUser = async (req, res, next) => {
    const { name, email, phone_number, password } = req.body;

    try {
        const newUser = await createUserService(
            name,
            email,
            phone_number,
            password
        );
        handleResponse(res, 201, "User created successfully", newUser);
    } catch (error) {
        next(error)
    }
}

const getUserByEmail = async (req, res, next) => {
    try {
        const user = await findUserByEmail(req.params.email)
        if (!user) return handleResponse(res, 404, "User not found")

        const { password_hash, ...safeUser } = user;
        handleResponse(res, 200, "User found", safeUser)
    } catch (error) {
        next(error)
    }
}

const getMe = async (req, res, next) => {
    try {
        // req.user comes from authMiddleware after verifying the JWT
        res.status(200).json({
            status: 200,
            message: "User info retrieved",
            data: req.user,
        });
    } catch (error) {
        next(error)
    }
}

module.exports = { createUser, getUserByEmail, getMe }
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const { findUserByEmail } = require("../models/userModel");
const handleResponse = require("../middlewares/handleResponse");

const loginUser = async (req, res, next) => {
	const { email, password } = req.body;

	try {
		// find user by email
		const user = await findUserByEmail(email);

		if (!user) {
			return handleResponse(res, 401, "Invalid email or password");
		}

		// compare password with hashed password
		const passwordMatch = await bcrypt.compare(password, user.password_hash);
		if (!passwordMatch) {
			return handleResponse(res, 401, "Invalid email or password");
		}

		// create JWT
		const token = jwt.sign(
			{
				id: user.id,
				email: user.email,
				role: user.role,
			},
			process.env.JWT_SECRET,
			{
				expiresIn: "24h",
			},
		);

		return handleResponse(res, 200, "Login successful", {
			token,
			user: {
				id: user.id,
				name: user.name,
				email: user.email,
				phone_number: user.phone_number,
				role: user.role,
			},
		});
	} catch (error) {
		next(error);
	}
};

module.exports = loginUser;
const pool = require("../database/db");
const bcrypt = require("bcrypt");

const createUserService = async (
    name,
    email,
    phone_number,
    password,
    role = "user"
) => {
    const existingUser = await pool.query(
        `SELECT id, email, phone_number
         FROM users
         WHERE email = $1 OR phone_number = $2`,
        [email, phone_number]
    );

    if (existingUser.rows.length > 0) {
        if (existingUser.rows[0].email === email) {
            throw new Error("Email already exists");
        }

        if (existingUser.rows[0].phone_number === phone_number) {
            throw new Error("Phone number already exists");
        }
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const result = await pool.query(
        `INSERT INTO users
            (name, email, phone_number, password_hash, role)
         VALUES
            ($1, $2, $3, $4, $5)
         RETURNING id, name, email, phone_number, role`,
        [name, email, phone_number, hashedPassword, role]
    );

    return result.rows[0];
};


// Normal user login
const findUserByEmail = async (email) => {
    const result = await pool.query(
        `SELECT
            id,
            name,
            email,
            phone_number,
            password_hash,
            role
         FROM users
         WHERE email = $1`,
        [email]
    );

    return result.rows[0];
};


// Admin login
const findAdminByEmail = async (email) => {
    const result = await pool.query(
        `SELECT
            id,
            name,
            email,
            phone_number,
            password_hash,
            role
         FROM users
         WHERE email = $1
         AND role = 'admin'`,
        [email]
    );

    return result.rows[0];
};


module.exports = {
    createUserService,
    findUserByEmail,
    findAdminByEmail
};
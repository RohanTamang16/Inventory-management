const pool = require('../database/db');

// Find user by email and role
const findUserByEmailAndRole = async (email, role) => {
    const result = await pool.query(
        `SELECT * FROM users WHERE email = $1 AND role = $2`,
        [email, role]
    );
    return result.rows[0];
};

// Find user by email (any role)
const findUserByEmail = async (email) => {
    const result = await pool.query(
        `SELECT * FROM users WHERE email = $1`,
        [email]
    );
    return result.rows;
};

// Create user with specific role
const createUserService = async (name, email, phone_number, password_hash, role = 'user') => {
    const result = await pool.query(
        `INSERT INTO users (name, email, phone_number, password_hash, role)
         VALUES ($1, $2, $3, $4, $5)
         RETURNING id, name, email, phone_number, role, created_at`,
        [name, email, phone_number, password_hash, role]
    );
    return result.rows[0];
};

module.exports = {
    findUserByEmailAndRole,
    findUserByEmail,
    createUserService
};
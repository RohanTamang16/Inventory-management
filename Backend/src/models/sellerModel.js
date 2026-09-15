const pool = require('../database/db');


// ===============================
// CREATE SELLER
// ===============================
const createSellerService = async (
    name,
    email,
    phone_number,
    password_hash
) => {

    const result = await pool.query(
        `
        INSERT INTO users
        (
            name,
            email,
            phone_number,
            password_hash,
            role
        )
        VALUES ($1, $2, $3, $4, 'seller')
        RETURNING
            id,
            name,
            email,
            phone_number,
            role,
            created_at
        `,
        [
            name,
            email,
            phone_number,
            password_hash
        ]
    );

    return result.rows[0];
};


// ===============================
// FIND SELLER BY EMAIL
// ===============================
const findSellerByEmail = async (email) => {

    const result = await pool.query(
        `
        SELECT *
        FROM users
        WHERE email = $1
        AND role = 'seller'
        `,
        [email]
    );

    return result.rows[0];
};


module.exports = {
    createSellerService,
    findSellerByEmail
};
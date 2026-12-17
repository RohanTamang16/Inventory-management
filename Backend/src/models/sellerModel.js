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

// Numbers for the seller dashboard (only this seller's data)
const getSellerStats = async (seller_id) => {
    const { rows: [stats] } = await pool.query(
        `SELECT
            (SELECT COUNT(*) FROM products WHERE seller_id = $1)::int AS total_products,
            (SELECT COUNT(*) FROM products WHERE seller_id = $1 AND status = 'pending')::int AS pending_products,
            (SELECT COUNT(*) FROM products WHERE seller_id = $1 AND status = 'approved')::int AS approved_products,
            (SELECT COUNT(*) FROM products WHERE seller_id = $1 AND status = 'rejected')::int AS rejected_products,
            (SELECT COUNT(*) FROM products WHERE seller_id = $1
                AND created_at >= date_trunc('month', NOW()))::int AS products_this_month,
            (SELECT COUNT(DISTINCT order_id) FROM order_items WHERE seller_id = $1)::int AS total_orders,
            (SELECT COUNT(DISTINCT oi.order_id)
                FROM order_items oi
                JOIN orders o ON o.id = oi.order_id
                WHERE oi.seller_id = $1
                  AND o.created_at >= date_trunc('month', NOW()))::int AS orders_this_month`,
        [seller_id]
    );
    return stats;
};

const getSellerRecentProducts = async (seller_id, limit = 5) => {
    const { rows } = await pool.query(
        `SELECT p.id, p.name, p.sku, p.status, p.image, p.created_at,
                c.name AS category
         FROM products p
         LEFT JOIN categories c ON c.id = p.category_id
         WHERE p.seller_id = $1
         ORDER BY p.created_at DESC
         LIMIT $2`,
        [seller_id, limit]
    );
    return rows;
};

module.exports = {
    createSellerService,
    findSellerByEmail,
    getSellerStats,
    getSellerRecentProducts
};

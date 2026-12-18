const pool = require('../database/db');

const getPendingProducts = async () => {
    const { rows } = await pool.query(
        `SELECT p.id, p.name, p.created_at, u.name AS seller_name
         FROM products p
         LEFT JOIN users u ON u.id = p.seller_id
         WHERE p.status = 'pending'
         ORDER BY p.created_at DESC`
    );
    return rows;
};

const getPendingOrders = async () => {
    const { rows } = await pool.query(
        `SELECT o.id, o.total_amount, o.created_at, u.name AS customer_name
         FROM orders o
         JOIN users u ON u.id = o.user_id
         WHERE o.status = 'pending'
         ORDER BY o.created_at DESC`
    );
    return rows;
};

const getStockProblems = async () => {
    const { rows } = await pool.query(
        `SELECT id, name, quantity, reorder_level, updated_at
         FROM products
         WHERE status = 'approved'
           AND quantity <= reorder_level
         ORDER BY quantity ASC`
    );
    return rows;
};

module.exports = { getPendingProducts, getPendingOrders, getStockProblems };
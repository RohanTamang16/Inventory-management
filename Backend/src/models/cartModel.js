const pool = require('../database/db');

// Product info needed to validate stock / approval before touching the cart
const getProductForCart = async (product_id) => {
    const result = await pool.query(
        `SELECT id, name, quantity, status FROM products WHERE id = $1`,
        [product_id]
    );
    return result.rows[0];
};

// How many of this product the user already has in the cart
const getCartQuantity = async (user_id, product_id) => {
    const result = await pool.query(
        `SELECT quantity FROM cart_items WHERE user_id = $1 AND product_id = $2`,
        [user_id, product_id]
    );
    return result.rows[0] ? Number(result.rows[0].quantity) : 0;
};

// Add a product, or increase the quantity if it is already in the cart
const addItem = async (user_id, product_id, quantity) => {
    await pool.query(
        `INSERT INTO cart_items (user_id, product_id, quantity)
         VALUES ($1, $2, $3)
         ON CONFLICT (user_id, product_id)
         DO UPDATE SET quantity = cart_items.quantity + EXCLUDED.quantity`,
        [user_id, product_id, quantity]
    );
};

// Set an exact quantity. Returns false if the item is not in the cart.
const setQuantity = async (user_id, product_id, quantity) => {
    const result = await pool.query(
        `UPDATE cart_items
         SET quantity = $3
         WHERE user_id = $1 AND product_id = $2`,
        [user_id, product_id, quantity]
    );
    return result.rowCount > 0;
};

const removeItem = async (user_id, product_id) => {
    const result = await pool.query(
        `DELETE FROM cart_items WHERE user_id = $1 AND product_id = $2`,
        [user_id, product_id]
    );
    return result.rowCount > 0;
};

const clearCart = async (user_id) => {
    await pool.query(`DELETE FROM cart_items WHERE user_id = $1`, [user_id]);
};

// Cart rows joined with product details (approved products only)
const getCartItems = async (user_id) => {
    const result = await pool.query(
        `SELECT
            ci.id,
            ci.product_id,
            ci.quantity,
            p.name,
            p.price,
            p.old_price,
            p.unit,
            p.image,
            p.quantity AS stock
         FROM cart_items ci
         JOIN products p ON p.id = ci.product_id
         WHERE ci.user_id = $1
           AND p.status = 'approved'
         ORDER BY ci.created_at DESC`,
        [user_id]
    );
    return result.rows;
};

module.exports = {
    getProductForCart,
    getCartQuantity,
    addItem,
    setQuantity,
    removeItem,
    clearCart,
    getCartItems
};
const pool = require('../database/db');

const createProduct = async (
    name,
    sku,
    category_id,
    price,
    quantity,
    reorder_level = 10
) => {
    const result = await pool.query(
        `INSERT INTO products 
        (name, sku, category_id, price, quantity, reorder_level)
        VALUES ($1, $2, $3, $4, $5, $6)
        RETURNING *`,
        [name, sku, category_id, price, quantity, reorder_level]
    );

    return result.rows[0];
};

const getAllProducts = async () => {
    const result = await pool.query(
        `SELECT p.*, c.name AS category_name
         FROM products p
         LEFT JOIN categories c ON p.category_id = c.id
         ORDER BY p.created_at DESC`
    );

    return result.rows;
};

const getProductById = async (id) => {
    const result = await pool.query(
        `SELECT * FROM products WHERE id = $1`,
        [id]
    );

    return result.rows[0];
};

const updateProduct = async (id, price, quantity, reorder_level) => {
    const result = await pool.query(
        `UPDATE products
         SET price = COALESCE($1, price),
             quantity = COALESCE($2, quantity),
             reorder_level = COALESCE($3, reorder_level),
             updated_at = NOW()
         WHERE id = $4
         RETURNING *`,
        [price, quantity, reorder_level, id]
    );

    return result.rows[0];
};

const getLowStockProducts = async () => {
    const result = await pool.query(
        `SELECT * FROM products
         WHERE quantity <= reorder_level`
    );

    return result.rows;
};

module.exports = {
    createProduct,
    getAllProducts,
    getProductById,
    updateProduct,
    getLowStockProducts
};
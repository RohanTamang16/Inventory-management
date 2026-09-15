const pool = require('../database/db')

const createCategory = async (seller_id, name) => {
    const result = await pool.query(
        `INSERT INTO categories (seller_id, name) VALUES ($1, $2) RETURNING id, seller_id, name`,
        [seller_id, name]
    );
    return result.rows[0];
};

const getAllCategoriesBySeller = async (seller_id) => {
    const result = await pool.query(
        `SELECT id, seller_id, name FROM categories WHERE seller_id = $1 ORDER BY name`,
        [seller_id]
    );
    return result.rows;
};

const getCategoryById = async (id) => {
    const result = await pool.query(
        `SELECT id, seller_id, name FROM categories WHERE id = $1`,
        [id]
    );
    return result.rows[0];
};

module.exports = { 
    createCategory, 
    getAllCategoriesBySeller,
    getCategoryById
};
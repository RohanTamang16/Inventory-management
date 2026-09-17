const pool = require('../database/db');

const createCategory = async (name) => {
    const result = await pool.query(
        `INSERT INTO categories (name) VALUES ($1) RETURNING id, name`,
        [name]
    );
    return result.rows[0];
};

const getAllCategories = async () => {
    const result = await pool.query(
        `SELECT id, name FROM categories ORDER BY name`
    );
    return result.rows;
};

module.exports = {
    createCategory,
    getAllCategories
};
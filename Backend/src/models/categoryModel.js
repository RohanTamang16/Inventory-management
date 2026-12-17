const pool = require('../database/db');

const createCategory = async (name, sku) => {
    const result = await pool.query(
        `INSERT INTO categories (name, sku) VALUES ($1, $2) RETURNING id, name, sku`,
        [name, sku]
    );
    return result.rows[0];
};

const getAllCategories = async () => {
    const result = await pool.query(
        `SELECT c.id, c.name, c.sku, COUNT(p.id)::int AS product_count
         FROM categories c
         LEFT JOIN products p ON p.category_id = c.id
         GROUP BY c.id, c.name, c.sku
         ORDER BY c.name`
    );
    return result.rows;
};

const findCategoryBySku = async (sku) => {
    const result = await pool.query(
        `SELECT id FROM categories WHERE UPPER(sku) = UPPER($1)`,
        [sku]
    );
    return result.rows[0];
};

// Case-insensitive name check (optionally ignore one category when renaming)
const findCategoryByName = async (name, excludeId = null) => {
    const result = await pool.query(
        `SELECT id FROM categories
         WHERE LOWER(name) = LOWER($1)
           AND ($2::int IS NULL OR id <> $2)`,
        [name, excludeId]
    );
    return result.rows[0];
};

const renameCategory = async (id, name) => {
    const result = await pool.query(
        `UPDATE categories SET name = $1 WHERE id = $2 RETURNING id, name`,
        [name, id]
    );
    return result.rows[0];
};

const countProductsInCategory = async (id) => {
    const result = await pool.query(
        `SELECT COUNT(*)::int AS count FROM products WHERE category_id = $1`,
        [id]
    );
    return result.rows[0].count;
};

const deleteCategory = async (id) => {
    const result = await pool.query(
        `DELETE FROM categories WHERE id = $1 RETURNING id`,
        [id]
    );
    return result.rows[0];
};

module.exports = {
    createCategory,
    findCategoryBySku,
    getAllCategories,
    findCategoryByName,
    renameCategory,
    countProductsInCategory,
    deleteCategory
};
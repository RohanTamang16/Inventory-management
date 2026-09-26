const pool = require('../database/db');

// Validate that category exists (categories are global, shared by all sellers)
const validateCategoryExists = async (category_id) => {
    const result = await pool.query(
        `SELECT id FROM categories WHERE id = $1`,
        [category_id]
    );
    return result.rows.length > 0;
};

const createProduct = async (
    seller_id,
    name,
    sku,
    category_id,
    price,
    old_price,
    unit,
    rating,
    reviews,
    discount,
    image,
    quantity,
    reorder_level = 10
) => {
    if (category_id) {
        const categoryValid = await validateCategoryExists(category_id);
        if (!categoryValid) {
            throw new Error("Category does not exist");
        }
    }

    const result = await pool.query(
        `INSERT INTO products
        (
            seller_id, name, sku, category_id, price, old_price,
            unit, rating, reviews, discount, image, quantity, reorder_level
        )
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)
        RETURNING *`,
        [seller_id, name, sku, category_id, price, old_price, unit, rating, reviews, discount, image, quantity, reorder_level]
    );

    return result.rows[0];
};

const getAllProducts = async () => {
    const result = await pool.query(
        `SELECT
            p.id,
            p.seller_id,
            p.name,
            p.sku,
            p.category_id,
            c.name AS category,
            p.price,
            p.old_price,
            p.unit,
            p.rating,
            p.reviews,
            p.discount,
            p.image,
            p.quantity,
            p.reorder_level,
            p.created_at,
            p.updated_at
         FROM products p
         LEFT JOIN categories c
         ON p.category_id = c.id
         ORDER BY p.created_at DESC`
    );

    return result.rows;
};


const getProductById = async (id) => {
    const result = await pool.query(
        `SELECT
            p.id,
            p.seller_id,
            p.name,
            p.sku,
            p.category_id,
            c.name AS category,
            p.price,
            p.old_price,
            p.unit,
            p.rating,
            p.reviews,
            p.discount,
            p.image,
            p.quantity,
            p.reorder_level,
            p.created_at,
            p.updated_at
         FROM products p
         LEFT JOIN categories c
         ON p.category_id = c.id
         WHERE p.id = $1`,
        [id]
    );

    return result.rows[0];
};


const updateProduct = async (
    id,
    name,
    sku,
    category_id,
    price,
    old_price,
    unit,
    rating,
    reviews,
    discount,
    image,
    quantity,
    reorder_level
) => {

    const result = await pool.query(
        `UPDATE products
         SET
            name = $1,
            sku = $2,
            category_id = $3,
            price = $4,
            old_price = $5,
            unit = $6,
            rating = $7,
            reviews = $8,
            discount = $9,
            image = $10,
            quantity = $11,
            reorder_level = $12,
            updated_at = NOW()
         WHERE id = $13
         RETURNING *`,
        [
            name,
            sku,
            category_id,
            price,
            old_price,
            unit,
            rating,
            reviews,
            discount,
            image,
            quantity,
            reorder_level,
            id
        ]
    );

    return result.rows[0];
};


const getLowStockProducts = async () => {
    const result = await pool.query(
        `SELECT
            p.id,
            p.seller_id,
            p.name,
            p.sku,
            p.category_id,
            c.name AS category,
            p.price,
            p.old_price,
            p.unit,
            p.rating,
            p.reviews,
            p.discount,
            p.image,
            p.quantity,
            p.reorder_level,
            p.created_at,
            p.updated_at
         FROM products p
         LEFT JOIN categories c
         ON p.category_id = c.id
         WHERE p.quantity <= p.reorder_level
         ORDER BY p.quantity ASC`
    );

    return result.rows;
};

const approveProductService = async (id) => {
    const result = await pool.query(
        `UPDATE products
         SET status = 'approved', updated_at = NOW()
         WHERE id = $1
         RETURNING *`,
        [id]
    );

    return result.rows[0];
};

const rejectProductService = async (id) => {
    const result = await pool.query(
        `UPDATE products
         SET status = 'rejected', updated_at = NOW()
         WHERE id = $1
         RETURNING *`,
        [id]
    );

    return result.rows[0];
};

module.exports = {
    createProduct,
    getAllProducts,
    getProductById,
    updateProduct,
    getLowStockProducts,
    approveProductService,
    rejectProductService
};
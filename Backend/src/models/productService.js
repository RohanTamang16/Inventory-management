const pool = require('../database/db');

// 7 days by default. For a quick demo, set REJECTED_RETENTION_SECONDS=120 in .env
const REJECTED_RETENTION_SECONDS =
    Number(process.env.REJECTED_RETENTION_SECONDS) || 7 * 24 * 60 * 60;

// Validate that category exists (categories are global, shared by all sellers)
const validateCategoryExists = async (category_id) => {
    const result = await pool.query(
        `SELECT id FROM categories WHERE id = $1`,
        [category_id]
    );
    return result.rows.length > 0;
};

// "Beverages" -> "BEV", "Fruits & Vegetables" -> "FRU", no category -> "GEN"
const buildPrefix = (name) => {
    const clean = (name || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
    return (clean.slice(0, 3) || 'GEN').padEnd(3, 'X');
};

// Next free SKU for a category: BEV-001, BEV-002, ...
const generateSku = async (category_id) => {
    let prefix = 'GEN';

    if (category_id) {
        const { rows } = await pool.query(
            `SELECT name FROM categories WHERE id = $1`,
            [category_id]
        );
        if (!rows[0]) throw new Error("Category does not exist");
        prefix = buildPrefix(rows[0].name);
    }

    const { rows: [row] } = await pool.query(
        `SELECT COALESCE(
                    MAX(SUBSTRING(sku FROM '^' || $1::text || '-([0-9]+)$')::int),
                    0
                ) AS max_num
         FROM products
         WHERE sku ~ ('^' || $1::text || '-[0-9]+$')`,
        [prefix]
    );

    return `${prefix}-${String(row.max_num + 1).padStart(3, '0')}`;
};

const createProduct = async (
    seller_id,
    name,
    _sku, // ignored: the server always generates the SKU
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

    // Retry if another seller grabbed the same SKU at the same moment
    for (let attempt = 0; attempt < 5; attempt++) {
        const sku = await generateSku(category_id);

        try {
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
        } catch (err) {
            if (err.code === '23505' && attempt < 4) continue; // duplicate SKU, try next number
            throw err;
        }
    }
};

const getAllProducts = async () => {
    const result = await pool.query(
        `SELECT
            p.id,
            p.seller_id,
            u.name  AS seller_name,
            u.email AS seller_email,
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
            p.status,
            p.created_at,
            p.updated_at
         FROM products p
         LEFT JOIN categories c ON p.category_id = c.id
         LEFT JOIN users u ON p.seller_id = u.id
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
         SET status = 'rejected', rejected_at = NOW(), updated_at = NOW()
         WHERE id = $1
         RETURNING *`,
        [id]
    );
    return result.rows[0];
};

const getProductsBySeller = async (seller_id) => {
    const result = await pool.query(
        `SELECT
            p.id, p.name, p.sku, c.name AS category,
            p.price, p.unit, p.image, p.quantity, p.reorder_level,
            p.status, p.rejected_at, p.created_at,
            CASE
                WHEN p.status = 'rejected' AND p.rejected_at IS NOT NULL
                THEN p.rejected_at + make_interval(secs => $2)
            END AS delete_at
         FROM products p
         LEFT JOIN categories c ON p.category_id = c.id
         WHERE p.seller_id = $1
         ORDER BY p.created_at DESC`,
        [seller_id, REJECTED_RETENTION_SECONDS]
    );
    return result.rows;
};

const getApprovedProducts = async () => {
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
            p.status
         FROM products p
         LEFT JOIN categories c ON p.category_id = c.id
         WHERE p.status = 'approved'
         ORDER BY p.created_at DESC`
    );

    return result.rows;
};

// Permanently deletes rejected products once their retention time is over.
// Products that already have sales, stock logs or forecasts are kept,
// because those tables reference the product and the delete would fail.
const purgeRejectedProducts = async () => {
    const result = await pool.query(
        `DELETE FROM products p
         WHERE p.status = 'rejected'
           AND p.rejected_at IS NOT NULL
           AND p.rejected_at + make_interval(secs => $1::double precision) <= NOW()
           AND NOT EXISTS (SELECT 1 FROM sales s WHERE s.product_id = p.id)
           AND NOT EXISTS (SELECT 1 FROM inventory_logs l WHERE l.product_id = p.id)
           AND NOT EXISTS (SELECT 1 FROM sales_forecasts f WHERE f.product_id = p.id)
         RETURNING p.id`,
        [REJECTED_RETENTION_SECONDS]
    );
    return result.rowCount;
};

module.exports = {
    createProduct,
    getAllProducts,
    getProductById,
    updateProduct,
    getLowStockProducts,
    approveProductService,
    rejectProductService,
    getProductsBySeller,
    getApprovedProducts,
    generateSku,
    purgeRejectedProducts   
};
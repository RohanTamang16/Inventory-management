const pool = require('../database/db');

// 'Main Store' is a placeholder. It must be a store name your AI model knows.
const getStockForAI = async () => {
    const { rows } = await pool.query(
        `SELECT name AS product, 'Main Store' AS store, quantity AS current_stock
         FROM products
         WHERE status = 'approved'`
    );
    return rows.map((r) => ({ ...r, current_stock: Number(r.current_stock) }));
};

module.exports = { getStockForAI };
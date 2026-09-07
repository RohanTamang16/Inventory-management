const pool = require('../database/db')

const logInventoryChange = async (product_id, change_type, quantity_change, note, created_by) => {
    const result = await pool.query(
        `INSERT INTO inventory_logs (product_id, change_type, quantity_change, note, created_by)
         VALUES ($1, $2, $3, $4, $5)
         RETURNING *`,
        [product_id, change_type, quantity_change, note, created_by]
    );
    return result.rows[0];
};

const getLogsByProduct = async (product_id) => {
    const result = await pool.query(
        `SELECT * FROM inventory_logs WHERE product_id = $1 ORDER BY created_at DESC`,
        [product_id]
    );
    return result.rows;
};

module.exports = { logInventoryChange, getLogsByProduct };
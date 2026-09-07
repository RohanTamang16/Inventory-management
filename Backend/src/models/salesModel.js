const pool = require('../database/db')
const { updateProductQuantity, getProductById } = require('./product.service')

const recordSale = async (product_id, quantity_sold, unit_price, sale_date) => {
    // insert the sale
    const result = await pool.query(
        `INSERT INTO sales (product_id, quantity_sold, unit_price, sale_date)
         VALUES ($1, $2, $3, $4)
         RETURNING *`,
        [product_id, quantity_sold, unit_price, sale_date]
    );

    // decrement stock to keep inventory accurate
    const product = await getProductById(product_id);
    if (product) {
        await updateProductQuantity(product_id, product.quantity - quantity_sold);
    }

    return result.rows[0];
};

const getSalesByProduct = async (product_id) => {
    const result = await pool.query(
        `SELECT * FROM sales WHERE product_id = $1 ORDER BY sale_date DESC`,
        [product_id]
    );
    return result.rows;
};

// this shape (date + quantity) is what you'll hand to your forecasting model later
const getSalesHistoryByProduct = async (product_id) => {
    const result = await pool.query(
        `SELECT sale_date, SUM(quantity_sold) AS total_quantity
         FROM sales
         WHERE product_id = $1
         GROUP BY sale_date
         ORDER BY sale_date ASC`,
        [product_id]
    );
    return result.rows;
};

module.exports = { recordSale, getSalesByProduct, getSalesHistoryByProduct };
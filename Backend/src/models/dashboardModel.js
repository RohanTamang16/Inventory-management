const pool = require('../database/db');

// Numbers for the admin dashboard cards
const getDashboardStats = async () => {
    const { rows: [stats] } = await pool.query(
        `SELECT
            (SELECT COUNT(*) FROM products)::int AS total_products,
            (SELECT COUNT(*) FROM products WHERE status = 'pending')::int AS pending_products,
            (SELECT COUNT(*) FROM orders)::int AS total_orders,
            (SELECT COUNT(*) FROM orders
                WHERE created_at >= date_trunc('month', NOW()))::int AS orders_this_month,
            (SELECT COUNT(*) FROM users WHERE role = 'user')::int AS total_customers,
            (SELECT COUNT(*) FROM users
                WHERE role = 'user'
                AND created_at >= date_trunc('month', NOW()))::int AS customers_this_month,
            (SELECT COALESCE(SUM(total_amount), 0) FROM orders
                WHERE status <> 'cancelled')::float AS revenue,
            (SELECT COALESCE(SUM(total_amount), 0) FROM orders
                WHERE status <> 'cancelled'
                AND created_at >= date_trunc('month', NOW()))::float AS revenue_this_month`
    );
    return stats;
};

// Latest orders for the "Recent Orders" table
const getRecentOrders = async (limit = 5) => {
    const { rows } = await pool.query(
        `SELECT o.id, o.total_amount, o.status, o.created_at,
                u.name AS customer_name
         FROM orders o
         JOIN users u ON u.id = o.user_id
         ORDER BY o.created_at DESC
         LIMIT $1`,
        [limit]
    );
    return rows;
};

// Approved products that are at or below their reorder level
const getStockAlerts = async (limit = 5) => {
    const { rows } = await pool.query(
        `SELECT id, name, quantity, reorder_level
         FROM products
         WHERE status = 'approved'
           AND quantity <= reorder_level
         ORDER BY quantity ASC
         LIMIT $1`,
        [limit]
    );
    return rows;
};

module.exports = { getDashboardStats, getRecentOrders, getStockAlerts };
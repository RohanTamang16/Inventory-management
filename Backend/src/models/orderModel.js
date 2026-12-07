const pool = require('../database/db');

const fail = (status, message) => Object.assign(new Error(message), { status });

// ===============================
// PLACE ORDER (customer checkout)
// ===============================
const placeOrder = async (user_id, shipping) => {
    const client = await pool.connect();
    try {
        await client.query('BEGIN');

        // lock the product rows so two buyers can't take the last item
        const { rows: cart } = await client.query(
            `SELECT ci.product_id, ci.quantity AS qty,
                    p.name, p.price, p.image, p.seller_id,
                    p.quantity AS stock, p.status
             FROM cart_items ci
             JOIN products p ON p.id = ci.product_id
             WHERE ci.user_id = $1
             FOR UPDATE OF p`,
            [user_id]
        );

        if (cart.length === 0) throw fail(400, 'Your cart is empty');

        for (const row of cart) {
            if (row.status !== 'approved')
                throw fail(400, `${row.name} is no longer available`);
            if (row.qty > row.stock)
                throw fail(400, `Only ${row.stock} of ${row.name} in stock`);
        }

        const total = cart.reduce((s, r) => s + Number(r.price) * r.qty, 0);

        const { rows: [order] } = await client.query(
            `INSERT INTO orders (user_id, total_amount, shipping_name, shipping_phone, shipping_address)
             VALUES ($1, $2, $3, $4, $5) RETURNING *`,
            [user_id, total, shipping.name, shipping.phone, shipping.address]
        );

        for (const r of cart) {
            await client.query(
                `INSERT INTO order_items (order_id, product_id, seller_id, name, price, quantity, image)
                 VALUES ($1,$2,$3,$4,$5,$6,$7)`,
                [order.id, r.product_id, r.seller_id, r.name, r.price, r.qty, r.image]
            );
            await client.query(
                `UPDATE products SET quantity = quantity - $1, updated_at = NOW() WHERE id = $2`,
                [r.qty, r.product_id]
            );
            await client.query(
                `INSERT INTO sales (product_id, quantity_sold, unit_price, sale_date)
                 VALUES ($1,$2,$3,CURRENT_DATE)`,
                [r.product_id, r.qty, r.price]
            );
            await client.query(
                `INSERT INTO inventory_logs (product_id, change_type, quantity_change, note, created_by)
                 VALUES ($1,'sale',$2,$3,$4)`,
                [r.product_id, -r.qty, `Order #${order.id}`, user_id]
            );
        }

        await client.query(`DELETE FROM cart_items WHERE user_id = $1`, [user_id]);

        await client.query('COMMIT');
        return order;
    } catch (err) {
        await client.query('ROLLBACK');
        throw err;
    } finally {
        client.release();
    }
};

// ===============================
// CUSTOMER: my orders
// ===============================
const getOrdersByUser = async (user_id) => {
    const { rows } = await pool.query(
        `SELECT o.*,
            COALESCE(json_agg(json_build_object(
                'id', oi.id, 'product_id', oi.product_id, 'name', oi.name,
                'price', oi.price, 'quantity', oi.quantity, 'image', oi.image
            ) ORDER BY oi.id) FILTER (WHERE oi.id IS NOT NULL), '[]') AS items
         FROM orders o
         LEFT JOIN order_items oi ON oi.order_id = o.id
         WHERE o.user_id = $1
         GROUP BY o.id
         ORDER BY o.created_at DESC`,
        [user_id]
    );
    return rows;
};

// ===============================
// ADMIN: all orders (with customer info)
// ===============================
const getAllOrders = async () => {
    const { rows } = await pool.query(
        `SELECT o.*,
            u.name  AS customer_name,
            u.email AS customer_email,
            COALESCE(json_agg(json_build_object(
                'id', oi.id, 'product_id', oi.product_id, 'name', oi.name,
                'price', oi.price, 'quantity', oi.quantity, 'image', oi.image
            ) ORDER BY oi.id) FILTER (WHERE oi.id IS NOT NULL), '[]') AS items
         FROM orders o
         JOIN users u ON u.id = o.user_id
         LEFT JOIN order_items oi ON oi.order_id = o.id
         GROUP BY o.id, u.name, u.email
         ORDER BY o.created_at DESC`
    );
    return rows;
};

// ===============================
// ADMIN: change order status
// Cancelling puts the stock back.
// ===============================
const updateOrderStatus = async (order_id, newStatus, admin_id) => {
    const client = await pool.connect();
    try {
        await client.query('BEGIN');

        const { rows: [order] } = await client.query(
            `SELECT id, status FROM orders WHERE id = $1 FOR UPDATE`,
            [order_id]
        );

        if (!order) throw fail(404, 'Order not found');
        if (order.status === 'cancelled')
            throw fail(400, 'A cancelled order cannot be changed');
        if (order.status === 'delivered' && newStatus !== 'delivered')
            throw fail(400, 'A delivered order cannot be changed');

        if (newStatus === 'cancelled') {
            const { rows: items } = await client.query(
                `SELECT product_id, quantity FROM order_items
                 WHERE order_id = $1 AND product_id IS NOT NULL`,
                [order_id]
            );

            for (const item of items) {
                await client.query(
                    `UPDATE products SET quantity = quantity + $1, updated_at = NOW() WHERE id = $2`,
                    [item.quantity, item.product_id]
                );
                await client.query(
                    `INSERT INTO inventory_logs (product_id, change_type, quantity_change, note, created_by)
                     VALUES ($1,'return',$2,$3,$4)`,
                    [item.product_id, item.quantity, `Order #${order_id} cancelled`, admin_id]
                );
            }
        }

        const { rows: [updated] } = await client.query(
            `UPDATE orders SET status = $1 WHERE id = $2 RETURNING *`,
            [newStatus, order_id]
        );

        await client.query('COMMIT');
        return updated;
    } catch (err) {
        await client.query('ROLLBACK');
        throw err;
    } finally {
        client.release();
    }
};

module.exports = { placeOrder, getOrdersByUser, getAllOrders, updateOrderStatus };
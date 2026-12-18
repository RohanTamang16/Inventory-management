const handleResponse = require('../middlewares/handleResponse');
const {
    getPendingProducts,
    getPendingOrders,
    getStockProblems
} = require('../models/notificationModel');

const getNotifications = async (req, res, next) => {
    try {
        const [products, orders, stock] = await Promise.all([
            getPendingProducts(),
            getPendingOrders(),
            getStockProblems()
        ]);

        const notifications = [
            ...products.map((p) => ({
                id: `product-${p.id}`,
                type: 'product',
                severity: 'warning',
                title: 'Product waiting for approval',
                message: `${p.name} was submitted by ${p.seller_name || 'a seller'}.`,
                link: '/admin/products',
                created_at: p.created_at
            })),

            ...orders.map((o) => ({
                id: `order-${o.id}`,
                type: 'order',
                severity: 'info',
                title: `New order #${o.id}`,
                message: `${o.customer_name} placed an order of Rs. ${Number(o.total_amount).toLocaleString()}.`,
                link: '/admin/orders',
                created_at: o.created_at
            })),

            ...stock.map((s) => {
                const out = Number(s.quantity) === 0;
                return {
                    id: `stock-${s.id}`,
                    type: 'stock',
                    severity: out ? 'danger' : 'warning',
                    title: out ? 'Out of stock' : 'Low stock',
                    message: out
                        ? `${s.name} is out of stock.`
                        : `Only ${s.quantity} left of ${s.name} (reorder level ${s.reorder_level}).`,
                    link: '/admin/products',
                    created_at: s.updated_at
                };
            })
        ].sort((a, b) => new Date(b.created_at) - new Date(a.created_at));

        handleResponse(res, 200, 'Notifications fetched', notifications);
    } catch (error) {
        next(error);
    }
};

module.exports = { getNotifications };
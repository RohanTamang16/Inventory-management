const handleResponse = require('../middlewares/handleResponse');
const {
    getDashboardStats,
    getRecentOrders,
    getStockAlerts
} = require('../models/dashboardModel');

const getAdminStats = async (req, res, next) => {
    try {
        const [stats, recent_orders, stock_alerts] = await Promise.all([
            getDashboardStats(),
            getRecentOrders(5),
            getStockAlerts(5)
        ]);

        handleResponse(res, 200, 'Dashboard data fetched', {
            stats,
            recent_orders,
            stock_alerts
        });
    } catch (error) {
        next(error);
    }
};

module.exports = { getAdminStats };
const handleResponse = require('../middlewares/handleResponse');
const {
    placeOrder,
    getOrdersByUser,
    getAllOrders,
    updateOrderStatus
} = require('../models/orderModel');

const VALID_STATUSES = ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'];

// CUSTOMER: checkout
const checkout = async (req, res, next) => {
    try {
        const { name, phone, address } = req.body;

        if (!name?.trim() || !phone?.trim() || !address?.trim())
            return handleResponse(res, 400, 'Name, phone and address are required');

        const order = await placeOrder(req.user.id, {
            name: name.trim(),
            phone: phone.trim(),
            address: address.trim(),
        });

        handleResponse(res, 201, 'Order placed successfully', order);
    } catch (err) {
        if (err.status) return handleResponse(res, err.status, err.message);
        next(err);
    }
};

// CUSTOMER: my orders
const getMyOrders = async (req, res, next) => {
    try {
        handleResponse(res, 200, 'Orders fetched', await getOrdersByUser(req.user.id));
    } catch (err) {
        next(err);
    }
};

// ADMIN: all orders
const getAdminOrders = async (req, res, next) => {
    try {
        handleResponse(res, 200, 'Orders fetched', await getAllOrders());
    } catch (err) {
        next(err);
    }
};

// ADMIN: update status
const changeOrderStatus = async (req, res, next) => {
    try {
        const id = Number(req.params.id);
        const { status } = req.body;

        if (!Number.isInteger(id))
            return handleResponse(res, 400, 'Invalid order id');

        if (!VALID_STATUSES.includes(status))
            return handleResponse(res, 400, 'Invalid status');

        const order = await updateOrderStatus(id, status, req.user.id);
        handleResponse(res, 200, 'Order status updated', order);
    } catch (err) {
        if (err.status) return handleResponse(res, err.status, err.message);
        next(err);
    }
};

module.exports = { checkout, getMyOrders, getAdminOrders, changeOrderStatus };
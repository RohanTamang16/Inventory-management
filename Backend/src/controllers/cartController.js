const handleResponse = require('../middlewares/handleResponse');

const {
    getProductForCart,
    getCartQuantity,
    addItem,
    setQuantity,
    removeItem,
    clearCart,
    getCartItems
} = require('../models/cartModel');

// Build the cart object the frontend uses: items + totals
const buildCart = async (user_id) => {
    const rows = await getCartItems(user_id);

    const items = rows.map((row) => ({
        id: row.id,
        product_id: row.product_id,
        name: row.name,
        price: Number(row.price),
        old_price: row.old_price ? Number(row.old_price) : null,
        unit: row.unit,
        image: row.image,
        stock: Number(row.stock),
        quantity: Number(row.quantity)
    }));

    const total_items = items.reduce((sum, item) => sum + item.quantity, 0);

    const subtotal =
        Math.round(
            items.reduce((sum, item) => sum + item.price * item.quantity, 0) * 100
        ) / 100;

    return { items, total_items, subtotal };
};

// ===============================
// GET CART
// ===============================
const getCart = async (req, res, next) => {
    try {
        const cart = await buildCart(req.user.id);
        handleResponse(res, 200, "Cart fetched successfully", cart);
    } catch (error) {
        next(error);
    }
};

// ===============================
// ADD TO CART
// ===============================
const addToCart = async (req, res, next) => {
    try {
        const user_id = req.user.id;
        const product_id = Number(req.body.product_id);
        const quantity = Number(req.body.quantity ?? 1);

        if (!Number.isInteger(product_id) || !Number.isInteger(quantity) || quantity < 1) {
            return handleResponse(res, 400, "Invalid product or quantity");
        }

        const product = await getProductForCart(product_id);

        // Only approved products can be bought
        if (!product || product.status !== 'approved') {
            return handleResponse(res, 404, "Product is not available");
        }

        const stock = Number(product.quantity);

        if (stock === 0) {
            return handleResponse(res, 400, "This product is out of stock");
        }

        const inCart = await getCartQuantity(user_id, product_id);

        if (inCart + quantity > stock) {
            return handleResponse(
                res,
                400,
                inCart > 0
                    ? `Only ${stock} in stock. You already have ${inCart} in your cart.`
                    : `Only ${stock} in stock`
            );
        }

        await addItem(user_id, product_id, quantity);

        const cart = await buildCart(user_id);
        handleResponse(res, 201, "Added to cart", cart);
    } catch (error) {
        next(error);
    }
};

// ===============================
// UPDATE QUANTITY
// ===============================
const updateCartItem = async (req, res, next) => {
    try {
        const user_id = req.user.id;
        const product_id = Number(req.params.productId);
        const quantity = Number(req.body.quantity);

        if (!Number.isInteger(product_id) || !Number.isInteger(quantity) || quantity < 1) {
            return handleResponse(res, 400, "Quantity must be 1 or more");
        }

        const product = await getProductForCart(product_id);

        if (!product || product.status !== 'approved') {
            return handleResponse(res, 404, "Product is not available");
        }

        if (quantity > Number(product.quantity)) {
            return handleResponse(res, 400, `Only ${product.quantity} in stock`);
        }

        const updated = await setQuantity(user_id, product_id, quantity);

        if (!updated) {
            return handleResponse(res, 404, "Item is not in your cart");
        }

        const cart = await buildCart(user_id);
        handleResponse(res, 200, "Cart updated", cart);
    } catch (error) {
        next(error);
    }
};

// ===============================
// REMOVE ONE ITEM
// ===============================
const removeCartItem = async (req, res, next) => {
    try {
        const user_id = req.user.id;
        const product_id = Number(req.params.productId);

        if (!Number.isInteger(product_id)) {
            return handleResponse(res, 400, "Invalid product");
        }

        await removeItem(user_id, product_id);

        const cart = await buildCart(user_id);
        handleResponse(res, 200, "Item removed", cart);
    } catch (error) {
        next(error);
    }
};

// ===============================
// CLEAR CART
// ===============================
const clearCartItems = async (req, res, next) => {
    try {
        await clearCart(req.user.id);

        const cart = await buildCart(req.user.id);
        handleResponse(res, 200, "Cart cleared", cart);
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getCart,
    addToCart,
    updateCartItem,
    removeCartItem,
    clearCartItems
};
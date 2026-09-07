// controllers/productController.js
const { createProduct: createProductService } = require('../models/productService')
const handleResponse = require('../middlewares/handleResponse')

const createProduct = async (req, res, next) => {
    const { name, sku, category_id, price, quantity, reorder_level } = req.body;

    try {
        const newProduct = await createProductService(
            name,
            sku,
            category_id,
            price,
            quantity,
            reorder_level,
        );
        handleResponse(res, 201, "New product created successfully", newProduct)
    } catch (error) {
        next(error)
    }
};

module.exports = { createProduct }
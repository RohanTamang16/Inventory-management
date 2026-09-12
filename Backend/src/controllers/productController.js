const {
    createProduct: createProductModel,
    getAllProducts,
    getProductById,
    updateProduct,
    getLowStockProducts
} = require('../models/productService');

const handleResponse = require('../middlewares/handleResponse');


// CREATE PRODUCT
const createProduct = async (req, res, next) => {
    const {
        name,
        sku,
        category_id,
        price,
        quantity,
        reorder_level
    } = req.body;

    try {
        const product = await createProductModel(
            name,
            sku,
            category_id,
            price,
            quantity,
            reorder_level
        );

        return handleResponse(
            res,
            201,
            'Product created successfully',
            product
        );
    } catch (error) {
        next(error);
    }
};


// GET ALL PRODUCTS
const getAllProduct = async (req, res, next) => {
    try {
        const products = await getAllProducts();

        return handleResponse(
            res,
            200,
            'Products fetched successfully',
            products
        );
    } catch (error) {
        next(error);
    }
};


// GET PRODUCT BY ID
const productById = async (req, res, next) => {
    const { id } = req.params;

    try {
        const product = await getProductById(id);

        if (!product) {
            return handleResponse(
                res,
                404,
                'Product not found'
            );
        }

        return handleResponse(
            res,
            200,
            'Product fetched successfully',
            product
        );
    } catch (error) {
        next(error);
    }
};


// UPDATE PRODUCT
const updateProductController = async (req, res, next) => {
    const { id } = req.params;

    const {
        price,
        quantity,
        reorder_level
    } = req.body;

    try {
        console.log('Product ID:', id);
        console.log('Price:', price);
        console.log('Quantity:', quantity);
        console.log('Reorder Level:', reorder_level);

        const updatedProduct = await updateProduct(
            id,
            price ?? null,
            quantity ?? null,
            reorder_level ?? null
        );

        if (!updatedProduct) {
            return handleResponse(
                res,
                404,
                'Product not found'
            );
        }

        return handleResponse(
            res,
            200,
            'Product updated successfully',
            updatedProduct
        );

    } catch (error) {
        next(error);
    }
};

// LOW STOCK PRODUCTS
const lowOnStock = async (req, res, next) => {
    try {
        const products = await getLowStockProducts();

        return handleResponse(
            res,
            200,
            'Low stock products fetched successfully',
            products
        );
    } catch (error) {
        next(error);
    }
};


module.exports = {
    createProduct,
    getAllProduct,
    productById,
    updateProductController,
    lowOnStock
};
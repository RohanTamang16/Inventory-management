const {
    createProduct: createProductService,
    getAllProducts,
    getProductById,
    updateProductQuantity,
    getLowStockProducts
} = require("../models/productService");

const handleResponse = require("../middlewares/handleResponse");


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
        const newProduct = await createProductService(
            name,
            sku,
            category_id,
            price,
            quantity,
            reorder_level
        );

        handleResponse(
            res,
            201,
            "New product created successfully",
            newProduct
        );
    } catch (error) {
        next(error);
    }
};


// GET ALL PRODUCTS
const getAllProduct = async (req, res, next) => {
    try {
        const allProducts = await getAllProducts();

        if (!allProducts || allProducts.length === 0) {
            return handleResponse(
                res,
                404,
                "No products found"
            );
        }

        handleResponse(
            res,
            200,
            "Products retrieved successfully",
            allProducts
        );
    } catch (error) {
        next(error);
    }
};


// GET PRODUCT BY ID
const productById = async (req, res, next) => {
    try {
        const product = await getProductById(req.params.id);

        if (!product) {
            return handleResponse(
                res,
                404,
                "Product not found"
            );
        }

        handleResponse(
            res,
            200,
            "Product retrieved successfully",
            product
        );
    } catch (error) {
        next(error);
    }
};

const updateQuantity = async (req, res, next) => {
    try {
        const { quantity } = req.body;

        if (quantity === undefined || quantity === null) {
            return res.status(400).json({
                message: "Quantity is required"
            });
        }

        if (!Number.isInteger(Number(quantity)) || Number(quantity) < 0) {
            return res.status(400).json({
                message: "Quantity must be a non-negative integer"
            });
        }

        const updatedProduct = await updateProductQuantity(
            req.params.id,
            Number(quantity)
        );

        if (!updatedProduct) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json({
            message: "Product quantity updated successfully",
            product: updatedProduct
        });
    } catch (error) {
        next(error);
    }
};

const lowOnStock = async (req, res, next) => {
    try {
        const products = await getLowStockProducts();

        if (!products || products.length === 0) {
            return handleResponse(
                res,
                404,
                "No low-stock products found"
            );
        }

        handleResponse(
            res,
            200,
            "Low-stock products retrieved successfully",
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
    updateQuantity,
    lowOnStock
};
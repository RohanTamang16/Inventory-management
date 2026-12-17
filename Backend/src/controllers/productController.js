const {
    createProduct,
    getAllProducts,
    getProductById,
    updateProduct,
    getLowStockProducts,
    approveProductService,
    rejectProductService,
    getProductsBySeller,
    getApprovedProducts,
    generateSku
} = require('../models/productService');


const createProductController = async (req, res) => {
    try {
        const {
            name,
            sku,
            category_id,
            price,
            old_price,
            unit,
            rating,
            reviews,
            discount,
            image,
            quantity,
            reorder_level
        } = req.body;

        // Get seller_id from authenticated user
        const seller_id = req.user.id;

        const product = await createProduct(
            seller_id,
            name,
            sku,
            category_id,
            price,
            old_price,
            unit,
            rating,
            reviews,
            discount,
            image,
            quantity,
            reorder_level
        );

        res.status(201).json({
            status: 201,
            message: "Product created successfully",
            data: product
        });

    } catch (error) {
        console.error("CREATE PRODUCT ERROR:", error);

        // Check if it's a category validation error
       if (error.message.includes("Category does not exist")) {
    return res.status(400).json({
        status: 400,
        message: "Invalid category",
        error: error.message
    });
}

        res.status(500).json({
            status: 500,
            message: "Something went wrong",
            error: error.message
        });
    }
};


const getAllProduct = async (req, res) => {
    try {
        const products = await getAllProducts();

        res.status(200).json({
            status: 200,
            message: "Products fetched successfully",
            data: products
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            status: 500,
            message: "Something went wrong",
            error: error.message
        });
    }
};


const productById = async (req, res) => {
    try {
        const { id } = req.params;

        const product = await getProductById(id);

        if (!product) {
            return res.status(404).json({
                status: 404,
                message: "Product not found"
            });
        }

        res.status(200).json({
            status: 200,
            message: "Product fetched successfully",
            data: product
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            status: 500,
            message: "Something went wrong",
            error: error.message
        });
    }
};


const updateProductController = async (req, res) => {
    try {
        const { id } = req.params;

        const {
            name,
            sku,
            category_id,
            price,
            old_price,
            unit,
            rating,
            reviews,
            discount,
            image,
            quantity,
            reorder_level
        } = req.body;

        console.log("ID:", id);
        console.log("BODY:", req.body);

        const product = await updateProduct(
            id,
            name,
            sku,
            category_id,
            price,
            old_price,
            unit,
            rating,
            reviews,
            discount,
            image,
            quantity,
            reorder_level
        );

        if (!product) {
            return res.status(404).json({
                status: 404,
                message: "Product not found"
            });
        }

        res.status(200).json({
            status: 200,
            message: "Product updated successfully",
            data: product
        });

    } catch (error) {
        console.error("UPDATE PRODUCT ERROR:", error);

        res.status(500).json({
            status: 500,
            message: "Something went wrong",
            error: error.message
        });
    }
};


const lowOnStock = async (req, res) => {
    try {
        const products = await getLowStockProducts();

        res.status(200).json({
            status: 200,
            message: "Low stock products fetched successfully",
            data: products
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            status: 500,
            message: "Something went wrong",
            error: error.message
        });
    }
};


const approveProduct = async (req, res) => {
    try {
        const { id } = req.params;

        const product = await approveProductService(id);

        if (!product) {
            return res.status(404).json({
                status: 404,
                message: "Product not found"
            });
        }

        res.status(200).json({
            status: 200,
            message: "Product approved successfully",
            data: product
        });

    } catch (error) {
        console.error("APPROVE PRODUCT ERROR:", error);

        res.status(500).json({
            status: 500,
            message: "Something went wrong",
            error: error.message
        });
    }
};


const rejectProduct = async (req, res) => {
    try {
        const { id } = req.params;

        const product = await rejectProductService(id);

        if (!product) {
            return res.status(404).json({
                status: 404,
                message: "Product not found"
            });
        }

        res.status(200).json({
            status: 200,
            message: "Product rejected successfully",
            data: product
        });

    } catch (error) {
        console.error("REJECT PRODUCT ERROR:", error);

        res.status(500).json({
            status: 500,
            message: "Something went wrong",
            error: error.message
        });
    }
};
const getMyProducts = async (req, res) => {
    try {
        const products = await getProductsBySeller(req.user.id);
        res.status(200).json({
            status: 200,
            message: "Your products fetched successfully",
            data: products
        });
    } catch (error) {
        console.error("GET MY PRODUCTS ERROR:", error);
        res.status(500).json({ status: 500, message: "Something went wrong", error: error.message });
    }
};

const getApproved = async (req, res) => {
    try {
        const products = await getApprovedProducts();

        res.status(200).json({
            status: 200,
            message: "Approved products fetched successfully",
            data: products
        });
    } catch (error) {
        console.error("GET APPROVED ERROR:", error);
        res.status(500).json({
            status: 500,
            message: "Something went wrong",
            error: error.message
        });
    }
};

const getNextSku = async (req, res) => {
    try {
        const sku = await generateSku(Number(req.params.categoryId));

        res.status(200).json({
            status: 200,
            message: "SKU generated",
            data: { sku }
        });
    } catch (error) {
        if (error.message.includes("Category does not exist")) {
            return res.status(400).json({ status: 400, message: "Invalid category" });
        }
        console.error("NEXT SKU ERROR:", error);
        res.status(500).json({ status: 500, message: "Something went wrong", error: error.message });
    }
};

module.exports = {
    createProductController,
    getAllProduct,
    productById,
    updateProductController,
    lowOnStock,
    rejectProduct,
    approveProduct,
    getMyProducts,
    getApproved,
    getNextSku
};
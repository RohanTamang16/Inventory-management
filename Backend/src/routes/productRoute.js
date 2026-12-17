const express = require("express");

const {
	createProductController,
	getAllProduct,
	productById,
	updateProductController,
	lowOnStock,
	approveProduct,
	rejectProduct,
    getMyProducts,
	getApproved,
	getNextSku
} = require("../controllers/productController");

const authMiddleware = require("../middlewares/authMiddleware");
const requireRole = require("../middlewares/requireRole");

const router = express.Router();

// SELLER - submit product
router.post(
	"/addproduct",
	authMiddleware,
	requireRole("seller"),
	createProductController,
);

router.get(
	"/my-products",
	authMiddleware,
	requireRole("seller"),
	getMyProducts,
);

router.get(
	"/next-sku/:categoryId",
	authMiddleware,
	requireRole("seller"),
	getNextSku,
);

// Get all products
router.get("/allproduct", getAllProduct);
	 
// PUBLIC - only approved products (customer homepage)
router.get('/approved', getApproved);


// ADMIN - low stock
router.get("/low-stock", authMiddleware, requireRole("admin"), lowOnStock);

// ADMIN - approve product
router.patch(
	"/:id/approve",
	authMiddleware,
	requireRole("admin"),
	approveProduct,
);

// ADMIN - reject product
router.patch(
	"/:id/reject",
	authMiddleware,
	requireRole("admin"),
	rejectProduct,
);

// Get product by ID
router.get("/:id", productById);

// ADMIN - update product
router.patch(
	"/:id",
	authMiddleware,
	requireRole("admin"),
	updateProductController,
);

module.exports = router;

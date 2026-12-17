const {
    createCategory,
    getAllCategories,
    findCategoryByName,
    renameCategory,
    countProductsInCategory,
    deleteCategory,
    findCategoryBySku
} = require('../models/categoryModel');

const createCategoryController = async (req, res) => {
    try {
        const name = req.body.name?.trim();
        const sku = req.body.sku?.trim().toUpperCase();

        if (!name || !sku) {
            return res.status(400).json({
                status: 400,
                message: "Category name and SKU are required"
            });
        }

        if (!/^[A-Z0-9]{2,10}$/.test(sku)) {
            return res.status(400).json({
                status: 400,
                message: "SKU must be 2-10 letters or numbers"
            });
        }

        if (await findCategoryByName(name)) {
            return res.status(409).json({
                status: 409,
                message: "A category with this name already exists"
            });
        }

        if (await findCategoryBySku(sku)) {
            return res.status(409).json({
                status: 409,
                message: `The SKU "${sku}" is already used by another category`
            });
        }

        const category = await createCategory(name, sku);

        res.status(201).json({
            status: 201,
            message: "Category created successfully",
            data: category
        });

    } catch (error) {
        console.error("CREATE CATEGORY ERROR:", error);
        res.status(500).json({
            status: 500,
            message: "Something went wrong",
            error: error.message
        });
    }
};

const getAllCategoriesController = async (req, res) => {
    try {
        const categories = await getAllCategories();

        res.status(200).json({
            status: 200,
            message: "Categories fetched successfully",
            data: categories
        });

    } catch (error) {
        console.error("GET CATEGORIES ERROR:", error);
        res.status(500).json({
            status: 500,
            message: "Something went wrong",
            error: error.message
        });
    }
};

const renameCategoryController = async (req, res) => {
    try {
        const id = Number(req.params.id);
        const name = req.body.name?.trim();

        if (!Number.isInteger(id)) {
            return res.status(400).json({ status: 400, message: "Invalid category id" });
        }

        if (!name) {
            return res.status(400).json({ status: 400, message: "Category name is required" });
        }

        if (await findCategoryByName(name, id)) {
            return res.status(409).json({
                status: 409,
                message: "A category with this name already exists"
            });
        }

        const category = await renameCategory(id, name);

        if (!category) {
            return res.status(404).json({ status: 404, message: "Category not found" });
        }

        res.status(200).json({
            status: 200,
            message: "Category updated successfully",
            data: category
        });

    } catch (error) {
        console.error("RENAME CATEGORY ERROR:", error);
        res.status(500).json({
            status: 500,
            message: "Something went wrong",
            error: error.message
        });
    }
};

const deleteCategoryController = async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id)) {
            return res.status(400).json({ status: 400, message: "Invalid category id" });
        }

        // products still point to this category, so it cannot be removed
        const used = await countProductsInCategory(id);

        if (used > 0) {
            return res.status(400).json({
                status: 400,
                message: `This category has ${used} ${used === 1 ? "product" : "products"}. Move or remove them first.`
            });
        }

        const deleted = await deleteCategory(id);

        if (!deleted) {
            return res.status(404).json({ status: 404, message: "Category not found" });
        }

        res.status(200).json({
            status: 200,
            message: "Category deleted successfully"
        });

    } catch (error) {
        console.error("DELETE CATEGORY ERROR:", error);
        res.status(500).json({
            status: 500,
            message: "Something went wrong",
            error: error.message
        });
    }
};

module.exports = {
    createCategory: createCategoryController,
    getAllCategories: getAllCategoriesController,
    renameCategory: renameCategoryController,
    deleteCategory: deleteCategoryController
};
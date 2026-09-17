const { createCategory, getAllCategories } = require('../models/categoryModel');

const createCategoryController = async (req, res) => {
    try {
        const { name } = req.body;

        if (!name || name.trim() === "") {
            return res.status(400).json({
                status: 400,
                message: "Category name is required"
            });
        }

        const category = await createCategory(name);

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

module.exports = {
    createCategory: createCategoryController,
    getAllCategories: getAllCategoriesController
};
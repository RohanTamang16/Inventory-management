const { createCategory: createCategoryService, getAllCategories: getAllCategoriesService } = require('../models/categoryModel')
const handleResponse = require('../middlewares/handleResponse')

const createCategory = async (req, res, next) => {
    const { name } = req.body;
    try {
        const newCategory = await createCategoryService(name);
        handleResponse(res, 201, "Category created successfully", newCategory);
    } catch (error) {
        next(error)
    }
}

const getAllCategories = async (req, res, next) => {
    try {
        const categories = await getAllCategoriesService();
        handleResponse(res, 200, "Categories retrieved", categories);
    } catch (error) {
        next(error)
    }
}

module.exports = { createCategory, getAllCategories }
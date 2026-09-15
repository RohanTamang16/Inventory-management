const { 
    createCategory: createCategoryService, 
    getAllCategoriesBySeller: getAllCategoriesBySellerService,
    getCategoryById: getCategoryByIdService
} = require('../models/categoryModel')
const handleResponse = require('../middlewares/handleResponse')

const createCategory = async (req, res, next) => {
    const { name } = req.body;
    const seller_id = req.user.id; // Get from authenticated user
    
    try {
        if (!name || name.trim() === '') {
            return handleResponse(res, 400, "Category name is required");
        }

        const newCategory = await createCategoryService(seller_id, name);
        handleResponse(res, 201, "Category created successfully", newCategory);
    } catch (error) {
        next(error)
    }
}

const getAllCategories = async (req, res, next) => {
    const seller_id = req.user.id; // Get only this seller's categories
    
    try {
        const categories = await getAllCategoriesBySellerService(seller_id);
        handleResponse(res, 200, "Categories retrieved", categories);
    } catch (error) {
        next(error)
    }
}

module.exports = { createCategory, getAllCategories }
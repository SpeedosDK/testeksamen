const categoryService = require('../services/categoryService');


async function createCategory(req, res, next) {
    try {
        const category = await categoryService.createCategory(req.body);
        if(!category) {
            return res.status(400).json(category);
        }
        return res.status(201).json(category);
    } catch (error) {
        next(error);
    }
}

async function readAllCategories(req, res, next) {
    try {
        const category = await categoryService.allCategories();
        if (!category) {
            return res.status(400).json(category);
        }
        return res.status(200).json(category);
    } catch (error) {
        next(error);
    }
}
async function updateCategory(req, res, next) {
    try {
        const categoryId = req.params.id;
        const category = req.body;
        const updatedCategory = await categoryService.updateCategory(categoryId, category);
        if (!updatedCategory) {
            return res.status(400).json(category);
        }
        return res.status(200).json(category);
    } catch (error) {
        next(error);
    }
}
async function deleteCategory(req, res, next) {
    try {
        const categoryId = req.params.id;
        const deletedCategory = await categoryService.deleteCategory(categoryId);
        if (!deletedCategory) {
            return res.status(400).json(deletedCategory);
        }
        return res.status(200).json(deletedCategory);
    } catch (error) {
        next(error);
    }
}
module.exports = {
    createCategory,
    readAllCategories,
    updateCategory,
    deleteCategory,
}
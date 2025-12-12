const Category = require('../models/categoryModel');

async function createCategory(category) {
    const category1 = new Category(category);
    const savedCategory = await category1.save();
    return savedCategory;
}

async function readAllCategories() {
    return Category.find();
}

async function updateCategory(categoryId, category) {
    return Category.findByIdAndUpdate(
        categoryId,
        category,
    {new: true, runValidators: true}
    );
}

async function deleteCategory(categoryId) {
    return Category.findByIdAndDelete(categoryId);
}

module.exports = {
    createCategory,
    readAllCategories,
    updateCategory,
    deleteCategory,
}
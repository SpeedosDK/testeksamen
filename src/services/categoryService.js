const categoryRepo = require('../data/categoryRepo');

async function createCategory(category) {
    return await categoryRepo.createCategory(category);
}

async function allCategories() {
    return categoryRepo.readAllCategories();
}
async function updateCategory(categoryId, category) {
    return await categoryRepo.updateCategory(categoryId, category);
}
async function deleteCategory(categoryId) {
    return await categoryRepo.deleteCategory(categoryId);
}

module.exports = {
    createCategory,
    allCategories,
    updateCategory,
    deleteCategory,
}
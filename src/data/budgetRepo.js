const Budget = require('../models/budgetModel');


async function createBudget(budgetData) {
    const budget = new Budget(budgetData);
    return budget.save();
}

async function readAllBudget() {
    return Budget.find();
}
async function updateBudget(budgetId, budgetData) {
    return Budget.findByIdAndUpdate(
        budgetId,
        budgetData,
        {new: true, runValidators: true}
    );
}
async function deleteBudget(budgetId) {
    return Budget.findByIdAndDelete(budgetId);
}



module.exports = {
    createBudget,
    readAllBudget,
    updateBudget,
    deleteBudget,
}
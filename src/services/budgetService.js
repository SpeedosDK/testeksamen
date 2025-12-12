const budgetRepo = require('../data/budgetRepo');
const transactionService = require('../services/transactionService');
async function createBudget(budgetData) {
    return await budgetRepo.createBudget(budgetData);
}
async function getAllBudgetWithSpendings() {
    const budgets = await budgetRepo.readAllBudget();

    const budgetsWithSpendings = await Promise.all(budgets.map(async (budget) => {
        const spent = await transactionService.getSpentAmount(budget.category, budget.month);

        const remaining = budget.totalBudget - spent;

        return {
            ...budget.toObject(),
            spentAmount: spent,
            remainingAmount: remaining,
        };
    })
    );
    return budgetsWithSpendings;
}
async function updateBudget(budgetId, budgetData) {
    return await budgetRepo.updateBudget(budgetId, budgetData);
}
async function deleteBudget(budgetId) {
    return await budgetRepo.deleteBudget(budgetId);
}
module.exports = {
    createBudget,
    getAllBudgetWithSpendings,
    updateBudget,
    deleteBudget,
}
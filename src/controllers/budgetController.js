const budgetService = require('../services/budgetService');

async function createBudget(req, res, next) {
    try {
        const budget = await budgetService.createBudget(req.body);
        if(!budget) {
            return res.status(400).json(budget);
        }
        return res.status(201).json(budget);
    } catch (error) {
        next(error);
    }
}
async function getAllBudgetWithSpendings(req, res, next) {
    try {
        const budget = await budgetService.getAllBudgetWithSpendings();
        if(!budget) {
            return res.status(400).json(budget);
        }
        return res.status(200).json(budget);
    } catch (error) {
        next(error);
    }
}
async function updateBudget(req, res, next) {
    try {
        const budgetId = req.params.budgetId;
        const budget = req.body;
        const updateBudget = await budgetService.updateBudget(budgetId, budget);
        if(!updateBudget) {
            return res.status(400).json(budget);
        }
        return res.status(200).json(budget);
    } catch (error) {
        next(error);
    }
}
async function deleteBudget(req, res, next) {
    try {
        const budgetId = req.params.budgetId;
        const deleteBudget = await budgetService.deleteBudget(budgetId);
        if(!deleteBudget) {
            return res.status(400).json(deleteBudget);
        }
        return res.status(200).json(deleteBudget);
    } catch (error) {
        next(error);
    }
}
module.exports = {
    createBudget,
    getAllBudgetWithSpendings,
    updateBudget,
    deleteBudget,
}
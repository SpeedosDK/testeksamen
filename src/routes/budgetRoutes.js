const express = require('express');
const  budgetController = require('../controllers/budgetController');
const router = express.Router();

router.get('/', budgetController.getAllBudgetWithSpendings);
router.post('/', budgetController.createBudget);
router.delete('/:id', budgetController.deleteBudget);
router.put('/:id', budgetController.updateBudget);

module.exports = router;
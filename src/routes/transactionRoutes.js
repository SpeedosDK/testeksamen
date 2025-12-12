const express = require('express');
const router = express.Router();
const {validateTransaction} = require('../middlewares/transactionValidate');
const transactionController = require('../controllers/transactionController');

router.get('/', transactionController.readAllTransactions);
router.post('/', validateTransaction ,transactionController.createTransaction);
router.put('/:id', validateTransaction ,transactionController.updateTransaction);
router.delete('/:id', transactionController.deleteTransaction);

module.exports = router;
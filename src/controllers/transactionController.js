const transactionService = require('../services/transactionService');

async function createTransaction(req, res, next) {
    try {
        const transaction = await transactionService.createTransaction(req.body);
        if(!transaction) {
            return res.status(400).json(transaction);
        }
        return res.status(201).json(transaction);
    } catch (error) {
        next(error);
    }
}

async function readAllTransactions(req, res, next) {
    try {
        const transactions = await transactionService.allTransactions();

        if(!transactions) {
            return res.status(404).json(transactions);
        }
        return res.status(200).json(transactions);
    } catch (error) {
        next(error);
    }
}

async function updateTransaction(req, res, next) {
    try {
        const transactionId = req.params.transactionId;
        const transaction = req.body;

        const updatedTransaction = await transactionService.updateTransaction(transactionId, transaction);

        if(!updatedTransaction) {
            return res.status(404).json(updatedTransaction);
        }
        return res.status(200).json(updatedTransaction);
    } catch (error) {
        next(error);
    }
}

async function deleteTransaction(req, res, next) {
    try {
        const transactionId = req.params.transactionId;
        const deletedTransaction = await transactionService.deleteTransaction(transactionId);
        if(!deletedTransaction) {
            return res.status(404).json(deletedTransaction);
        }
        return res.status(204).json(deletedTransaction);
    } catch (error) {
        next(error);
    }
}

module.exports = {
    createTransaction,
    readAllTransactions,
    updateTransaction,
    deleteTransaction,
}
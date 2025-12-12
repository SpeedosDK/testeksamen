const transactionRepo = require('../data/transactionRepo');


async function createTransaction(transaction) {
    return transactionRepo.createTransaction(transaction);
}

async function allTransactions() {
    return transactionRepo.readTransactions();
}

async function updateTransaction(transactionId, transaction) {
    return transactionRepo.updateTransaction(transactionId, transaction);
}
async function deleteTransaction(transactionId) {
    return transactionRepo.deleteTransaction(transactionId);
}

async function getSpentAmount(transactionId, month) {
    return transactionRepo.getSpentAmount(transactionId, month);
}

module.exports = {
    createTransaction,
    allTransactions,
    updateTransaction,
    deleteTransaction,
    getSpentAmount,
}
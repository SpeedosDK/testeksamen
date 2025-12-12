const Transaction = require('../models/transactionModel');


// CRUD

async function createTransaction(transactionData) {
    const transaction = new Transaction(transactionData);
    const savedTransaction = await transaction.save();
    return savedTransaction;
}

async function readTransactions() {
    return Transaction.find();
}

async function updateTransaction(transactionId, transaction) {
    return Transaction.findByIdAndUpdate(
        transactionId,
        transaction,
        {new: true, runValidators: true}
    );
}

async function deleteTransaction(transactionId) {
    return Transaction.findByIdAndDelete(transactionId);
}

async function getSpentAmount(categoryId, month) {
    const startOfMonth = new Date(month.getFullYear(), month.getMonth(), 1);
    const endOfMonth = new Date(month.getFullYear(), month.getMonth() + 1, 0, 23, 59, 59);

    const result = await Transaction.aggregate([
        {
            $match: {
                category: categoryId,
                transactionType: 'Outcome',
                date: {
                    $gte: startOfMonth,
                    $lte: endOfMonth,
                }
            }
        },
        {
            $group: {
                _id: null,
                totalSpent: {$sum : '$amount'}
            }
        }
    ]);
    return result.length > 0 ? result[0].totalSpent : 0;
}

module.exports = {
    createTransaction,
    readTransactions,
    updateTransaction,
    deleteTransaction,
    getSpentAmount,
}
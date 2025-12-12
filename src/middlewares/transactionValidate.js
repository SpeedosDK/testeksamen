const {transactionTypes} = require('../utils/transactionType');

function validateTransaction(req, res, next) {
    const { transactionType, amount, date} = req.body;
    const errors = [];

    if(typeof transactionType !== 'string' || !transactionType.trim() || !transactionTypes.includes(transactionType)) {
        errors.push('Invalid transaction type');
    }

    if(typeof amount !== 'number') {
        errors.push('Invalid amount');
    }
    if(typeof date !== 'string' || !date.trim()) {
        errors.push('Invalid date');
    }

    if(errors.length > 0) {
        return res.status(400).send({errors});
    }
    next();
}
module.exports.validateTransaction = validateTransaction;
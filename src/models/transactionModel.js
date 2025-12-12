const mongoose = require('mongoose');
const { transactionTypes} = require('../utils/transactionType');

const transactionSchema = new mongoose.Schema({
    transactionType: {type: String, required: true, enum: transactionTypes},
    amount: {type: Number, required: true},
    date: {type: Date, required: true},

    category: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Category',
        required: function() {return this.transactionType === 'Outcome';}
    }
});

module.exports = mongoose.model('Transaction', transactionSchema);
const mongoose = require('mongoose');

const budgetSchema = new mongoose.Schema({
    category: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Category',
        required: true
    },
    month: {
        type: Date,
        required: true
    },
    totalBudget: {
        type: Number,
        required: true
    }

});
module.exports = mongoose.model('Budget', budgetSchema);
const express = require('express');
const app = express();
const {errorHandler} = require('./middlewares/errorHandler');
const path = require('path');

const {connectToDatabase} = require('./services/db');
const { log } = require('./middlewares/logger');
const transactionRouter = require('./routes/transactionRoutes');
const categoryRouter = require('./routes/categoryRoutes');
const budgetRoutes = require('./routes/budgetRoutes');

connectToDatabase();

app.use(express.json());
app.use(log);
app.use(express.static(path.join(__dirname, '..','public')));

app.use('/api', transactionRouter);
app.use('/api/category', categoryRouter);
app.use('/api/budget', budgetRoutes);

app.use(errorHandler);

module.exports = app;
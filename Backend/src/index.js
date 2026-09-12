const express = require('express');
const cors = require('cors');
require('dotenv').config();

const userRoute = require('./routes/userRoute');
const adminRoute = require('./routes/adminRoute');
const productRoute = require('./routes/productRoute');
const categoryRoute = require('./routes/categoryRoute');

const errorHandling = require('./middlewares/errorHandler');

const app = express();


// ================================
// Middlewares
// ================================

app.use(express.json());
app.use(cors());


// ================================
// Routes
// ================================

app.use('/api/auth', userRoute);

app.use('/api/admin', adminRoute);

app.use('/api/product', productRoute);

app.use('/api/categories', categoryRoute);


// ================================
// Error Handling
// ================================

app.use(errorHandling);


// ================================
// Start Server
// ================================

const port = process.env.PORT || 9000;

const startServer = async () => {
    try {
        app.listen(port, () => {
            console.log(`Server started at http://localhost:${port}`);
        });
    } catch (error) {
        console.error('Failed to start server:', error);
    }
};

startServer();
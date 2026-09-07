const express = require('express')
const cors = require('cors')
const dotenv =  require('dotenv').config()
const userRoute = require('./routes/userRoute')
const adminRoute = require('./routes/adminRoute')
const productRoute = require('./routes/productRoute')
const errorHandling = require('./middlewares/errorHandler')
const app = express()

// middlewares 
app.use(express.json());
app.use(cors());

// routes
app.use('/api/auth', userRoute)
app.use('/api/admin', adminRoute)
app.use('/api/product', productRoute)
app.use('/api/categories', require('./routes/categoryRoute'))
app.use('/api', require('./routes/productRoute'))
app.use('/api', require('./routes/productRoute'))
app.use('/api', require('./routes/productRoute'))


// error handling middleware
app.use(errorHandling)
// Start server
const port = process.env.PORT || 9000
const startServer = async () => {
	try {
		app.listen(port, () => {
			console.log(`Server started at http://localhost:${port}`);
		});
	} catch (error) {
		console.error("Failed to start server:", error);
	}
};

startServer()
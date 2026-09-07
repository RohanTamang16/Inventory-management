const express = require('express')
const cors = require('cors')
const createTable = require('./data/createTable')
const dotenv =  require('dotenv').config()

const app = express()

// middlewares 
app.use(express.json());
app.use(cors());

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
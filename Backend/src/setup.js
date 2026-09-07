const createTable = require('./data/createTable')

createTable().then(() => {
	console.log("Setup complete");
	process.exit();
});
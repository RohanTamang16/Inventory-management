// hashPassword.js — run once, then delete
const bcrypt = require('bcrypt');

const password = 'YourAdminPassword123!';
bcrypt.hash(password, 10).then(hash => console.log(hash));
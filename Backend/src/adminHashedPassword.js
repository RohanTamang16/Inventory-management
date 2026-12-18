// hashPassword.js — run once, then delete
const bcrypt = require('bcrypt');

const password = 'Sulavshrestha@1022';
bcrypt.hash(password, 10).then(hash => console.log(hash));
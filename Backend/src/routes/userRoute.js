const express = require('express')
const { createUser, getUserByEmail, getMe } = require('../controllers/userController')
const loginUser = require('../controllers/loginController')
const validateUser = require('../middlewares/userValidation')
const validateLogin = require('../middlewares/loginValidation')
const authMiddleware = require('../middlewares/authMiddleware')

const router = express.Router()

router.post('/signup', validateUser, createUser)
router.post('/login', validateLogin, loginUser)
router.get('/me', authMiddleware, getMe)
router.get('/:email', getUserByEmail) // consider protecting this later — currently public

module.exports = router
const express = require('express');
const authMiddleware = require('../middlewares/authMiddleware');
const requireRole = require('../middlewares/requireRole');
const { getForecastRecommendations } = require('../controllers/forecastController');

const router = express.Router();

router.get('/recommendations', authMiddleware, requireRole('admin'), getForecastRecommendations);

module.exports = router;
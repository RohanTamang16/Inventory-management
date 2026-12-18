const handleResponse = require('../middlewares/handleResponse');
const { getStockForAI } = require('../models/forecastModel');
const { getRecommendations } = require('../services/aiService');

// ADMIN: stock from the database, sent to the AI, recommendations back
const getForecastRecommendations = async (req, res, next) => {
    try {
        const days = Number(req.query.days) === 7 ? 7 : 14;

        const stock = await getStockForAI();

        if (stock.length === 0)
            return handleResponse(res, 200, 'No approved products to forecast', []);

        const recommendations = await getRecommendations(stock, days);

        handleResponse(res, 200, 'Recommendations generated', recommendations);
    } catch (err) {
        next(err);
    }
};

module.exports = { getForecastRecommendations };
// controllers/adminController.js
const getDashboard = async (req, res) => {
    res.status(200).json({
        status: 200,
        message: `Welcome, admin ${req.user.email}`,
    });
};

module.exports = { getDashboard };
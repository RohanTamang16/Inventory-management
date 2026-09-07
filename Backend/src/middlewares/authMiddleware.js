const jwt = require('jsonwebtoken');

const authMiddleware = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Expects "Bearer <token>"

  if (!token) {
    return res.status(401).json({
      status: 401,
      message: 'Access denied. No token provided.'
    });
  }

  try {
   console.log("Token received:", token);
    console.log("Secret being used:", process.env.JWT_SECRET);
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({
        status: 401,
        message: 'Token expired. Please log in again.'
      });
    }
    return res.status(403).json({
      status: 403,
      message: 'Invalid token.'
    });
  }
};

module.exports = authMiddleware;
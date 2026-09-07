const requireRole = (...allowedRoles) => {
    return (req, res, next) => {
        if (!req.user) {
            return res.status(401).json({
                status: 401,
                message: "Access denied. No user found.",
            });
        }

        if (!allowedRoles.includes(req.user.role)) {
            return res.status(403).json({
                status: 403,
                message: "Access denied. You do not have permission to perform this action.",
            });
        }

        next();
    };
};

module.exports = requireRole;
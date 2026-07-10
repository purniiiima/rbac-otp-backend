const { createLog } = require("../services/log.service");

const { LOG_ACTIONS } = require("../utils/constants");

const roleMiddleware = (...roles) => {
  return async (req, res, next) => {
    try {
      if (!roles.includes(req.user.role)) {
        await createLog({
          userId: req.user.userId,

          mobile: req.user.mobile,

          action: LOG_ACTIONS.ACCESS_DENIED,

          status: "FAILED",

          ipAddress: req.ip,

          userAgent: req.get("User-Agent"),

          message: `${req.user.role} tried to access ${req.originalUrl}`,
        });

        return res.status(403).json({
          success: false,

          message: "Access Denied",
        });
      }

      next();
    } catch (error) {
      return res.status(500).json({
        success: false,

        message: "Server Error",
      });
    }
  };
};

module.exports = roleMiddleware;

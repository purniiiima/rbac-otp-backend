const Log = require("../models/Log");

const getLogs = async (req, res) => {
  try {
    // Pagination
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    // Filters
    const filter = {};

    if (req.query.action) {
      filter.action = req.query.action;
    }

    if (req.query.status) {
      filter.status = req.query.status;
    }

    // Get total count
    const totalLogs = await Log.countDocuments(filter);

    // Fetch logs
    const logs = await Log.find(filter)
      .populate("userId", "name mobile role")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    return res.status(200).json({
      success: true,
      page,
      limit,
      totalLogs,
      totalPages: Math.ceil(totalLogs / limit),
      data: logs,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

const getLoginLogs = async (req, res) => {
  try {
    const logs = await Log.find({
      action: {
        $in: ["LOGIN_SUCCESS", "LOGIN_FAILED"],
      },
    })
      .populate("userId", "name mobile role")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,

      count: logs.length,

      data: logs,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,

      message: "Server Error",
    });
  }
};

module.exports = {
  getLogs,

  getLoginLogs,
};

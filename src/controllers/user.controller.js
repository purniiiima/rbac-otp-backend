const User = require("../models/User");

const { ROLES, LOG_ACTIONS } = require("../utils/constants");

const { createLog } = require("../services/log.service");

const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.userId).select("-__v");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: user,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

const getUsers = async (req, res) => {
  try {
    const users = await User.find().select("-__v");

    return res.status(200).json({
      success: true,

      count: users.length,

      data: users,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,

      message: "Server Error",
    });
  }
};

const createUser = async (req, res) => {
  try {
    const { name, mobile, role } = req.body;

    const exists = await User.findOne({ mobile });

    if (exists) {
      return res.status(400).json({
        success: false,

        message: "Mobile already exists",
      });
    }

    const user = await User.create({
      name,

      mobile,

      role,
    });

    await createLog({
      userId: req.user.userId,

      mobile,

      action: LOG_ACTIONS.USER_CREATED,

      status: "SUCCESS",

      ipAddress: req.ip,

      userAgent: req.get("User-Agent"),

      message: `Created user ${name}`,
    });

    return res.status(201).json({
      success: true,

      message: "User created successfully",

      data: user,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,

      message: "Server Error",
    });
  }
};

const updateRole = async (req, res) => {
  try {
    const { role } = req.body;

    if (!Object.values(ROLES).includes(role)) {
      return res.status(400).json({
        success: false,

        message: "Invalid role",
      });
    }

    const user = await User.findByIdAndUpdate(
      req.params.id,

      { role },

      { new: true },
    );

    if (!user) {
      return res.status(404).json({
        success: false,

        message: "User not found",
      });
    }

    await createLog({
      userId: req.user.userId,

      mobile: user.mobile,

      action: LOG_ACTIONS.ROLE_UPDATED,

      status: "SUCCESS",

      ipAddress: req.ip,

      userAgent: req.get("User-Agent"),

      message: `Role updated to ${role}`,
    });

    return res.status(200).json({
      success: true,

      message: "Role updated successfully",

      data: user,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,

      message: "Server Error",
    });
  }
};

const deleteUser = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);

    if (!user) {
      return res.status(404).json({
        success: false,

        message: "User not found",
      });
    }

    await createLog({
      userId: req.user.userId,

      mobile: user.mobile,

      action: LOG_ACTIONS.USER_DELETED,

      status: "SUCCESS",

      ipAddress: req.ip,

      userAgent: req.get("User-Agent"),

      message: `Deleted user ${user.name}`,
    });

    return res.status(200).json({
      success: true,

      message: "User deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,

      message: "Server Error",
    });
  }
};

module.exports = {
  getProfile,
  getUsers,
  createUser,
  updateRole,
  deleteUser,
};

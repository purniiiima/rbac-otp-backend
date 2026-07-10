const User = require("../models/User");
const OTP = require("../models/OTP");

const { createOTP } = require("../services/otp.service");
const { createLog } = require("../services/log.service");
const { generateToken } = require("../services/jwt.service");

const { LOG_ACTIONS } = require("../utils/constants");

// POST /auth/send-otp
const sendOTP = async (req, res) => {
  try {
    const { mobile } = req.body;

    // Check if user exists
    const user = await User.findOne({ mobile });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // Check if user is active
    if (!user.isActive) {
      return res.status(403).json({
        success: false,
        message: "User is inactive",
      });
    }

    // Generate OTP
    const otpDoc = await createOTP(mobile);
    console.log("Requested Mobile:", mobile);
    console.log("OTP Document:", otpDoc);

    // Log OTP generation
    await createLog({
      userId: user._id,
      mobile,
      action: LOG_ACTIONS.OTP_GENERATED,
      status: "SUCCESS",
      ipAddress: req.ip,
      userAgent: req.get("User-Agent"),
      message: "OTP generated successfully",
    });

    // Return OTP (Assignment requirement for testing)
    return res.status(200).json({
      success: true,
      message: "OTP sent successfully",
      otp: otpDoc.otp,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// POST /auth/verify-otp

const verifyOTP = async (req, res) => {
  try {
    const { mobile, otp } = req.body;

    // Find user
    const user = await User.findOne({ mobile });

    if (!user) {
      await createLog({
        mobile,
        action: LOG_ACTIONS.LOGIN_FAILED,
        status: "FAILED",
        ipAddress: req.ip,
        userAgent: req.get("User-Agent"),
        message: "User not found",
      });

      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // Check active user
    if (!user.isActive) {
      await createLog({
        userId: user._id,
        mobile,
        action: LOG_ACTIONS.LOGIN_FAILED,
        status: "FAILED",
        ipAddress: req.ip,
        userAgent: req.get("User-Agent"),
        message: "Inactive user",
      });

      return res.status(403).json({
        success: false,
        message: "User is inactive",
      });
    }

    // Find latest OTP
    const otpDoc = await OTP.findOne({ mobile });

    if (!otpDoc) {
      return res.status(404).json({
        success: false,
        message: "OTP not found",
      });
    }

    // Already used
    if (otpDoc.isUsed) {
      return res.status(400).json({
        success: false,
        message: "OTP already used",
      });
    }

    // Expired
    if (new Date() > otpDoc.expiresAt) {
      await createLog({
        userId: user._id,
        mobile,
        action: LOG_ACTIONS.OTP_EXPIRED,
        status: "FAILED",
        ipAddress: req.ip,
        userAgent: req.get("User-Agent"),
        message: "OTP expired",
      });

      return res.status(400).json({
        success: false,
        message: "OTP expired",
      });
    }

    // Maximum attempts
    if (otpDoc.attemptCount >= 3) {
      return res.status(400).json({
        success: false,
        message: "Maximum OTP attempts exceeded",
      });
    }

    // Wrong OTP
    if (otpDoc.otp !== otp) {
      otpDoc.attemptCount += 1;
      await otpDoc.save();

      await createLog({
        userId: user._id,
        mobile,
        action: LOG_ACTIONS.OTP_INVALID,
        status: "FAILED",
        ipAddress: req.ip,
        userAgent: req.get("User-Agent"),
        message: `Invalid OTP. Attempt ${otpDoc.attemptCount}`,
      });

      await createLog({
        userId: user._id,
        mobile,
        action: LOG_ACTIONS.LOGIN_FAILED,
        status: "FAILED",
        ipAddress: req.ip,
        userAgent: req.get("User-Agent"),
        message: "Login failed due to invalid OTP",
      });

      return res.status(400).json({
        success: false,
        message: "Invalid OTP",
      });
    }

    // OTP verified
    otpDoc.isUsed = true;
    await otpDoc.save();

    await createLog({
      userId: user._id,
      mobile,
      action: LOG_ACTIONS.OTP_VERIFIED,
      status: "SUCCESS",
      ipAddress: req.ip,
      userAgent: req.get("User-Agent"),
      message: "OTP verified successfully",
    });

    const token = generateToken(user);

    await createLog({
      userId: user._id,
      mobile,
      action: LOG_ACTIONS.LOGIN_SUCCESS,
      status: "SUCCESS",
      ipAddress: req.ip,
      userAgent: req.get("User-Agent"),
      message: "Login successful",
    });

    return res.status(200).json({
      success: true,
      message: "Login successful",
      token,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

module.exports = {
  sendOTP,
  verifyOTP,
};

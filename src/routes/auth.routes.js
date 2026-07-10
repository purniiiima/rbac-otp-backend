const express = require("express");

const router = express.Router();

const { sendOTP, verifyOTP } = require("../controllers/auth.controller");

const {
  sendOTPValidation,
  verifyOTPValidation,
} = require("../validators/auth.validator");

const validate = require("../middleware/validate.middleware");

// POST /auth/send-otp
router.post("/send-otp", sendOTPValidation, validate, sendOTP);

router.post("/verify-otp", verifyOTPValidation, validate, verifyOTP);

module.exports = router;

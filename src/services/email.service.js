const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

const sendOTPEmail = async (email, otp) => {
  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to: email,
    subject: "Your OTP",
    html: `
      <h2>Your OTP is</h2>
      <h1>${otp}</h1>
      <p>OTP expires in 1 minute.</p>
    `,
  });
};

module.exports = {
  sendOTPEmail,
};

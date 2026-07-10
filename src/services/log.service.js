const Log = require("../models/Log");

const createLog = async ({
  userId = null,
  mobile = "",
  action,
  status,
  ipAddress = "",
  userAgent = "",
  message = "",
  session = null,
}) => {
  return Log.create(
    [
      {
        userId,
        mobile,
        action,
        status,
        ipAddress,
        userAgent,
        message,
      },
    ],
    { session },
  );
};

module.exports = {
  createLog,
};

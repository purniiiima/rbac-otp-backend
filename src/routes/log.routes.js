const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/auth.middleware");

const roleMiddleware = require("../middleware/role.middleware");

const {
  getLogs,

  getLoginLogs,
} = require("../controllers/log.controller");

const { ROLES } = require("../utils/constants");

// All Logs

router.get(
  "/",

  authMiddleware,

  roleMiddleware(
    ROLES.SUPER_ADMIN,

    ROLES.ADMIN,
  ),

  getLogs,
);

// Login Logs

router.get(
  "/login",

  authMiddleware,

  roleMiddleware(
    ROLES.SUPER_ADMIN,

    ROLES.ADMIN,
  ),

  getLoginLogs,
);

module.exports = router;

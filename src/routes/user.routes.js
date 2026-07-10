const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/auth.middleware");
const roleMiddleware = require("../middleware/role.middleware");

const {
  getProfile,
  getUsers,
  createUser,
  updateRole,
  deleteUser,
} = require("../controllers/user.controller");

const { ROLES } = require("../utils/constants");

// Any Logged-in User
router.get("/profile", authMiddleware, getProfile);

// SUPER_ADMIN, ADMIN, MANAGER
router.get(
  "/",
  authMiddleware,
  roleMiddleware(ROLES.SUPER_ADMIN, ROLES.ADMIN, ROLES.MANAGER),
  getUsers,
);

// SUPER_ADMIN, ADMIN
router.post(
  "/",
  authMiddleware,
  roleMiddleware(ROLES.SUPER_ADMIN, ROLES.ADMIN),
  createUser,
);

// SUPER_ADMIN
router.patch(
  "/:id/role",
  authMiddleware,
  roleMiddleware(ROLES.SUPER_ADMIN),
  updateRole,
);

// SUPER_ADMIN
router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware(ROLES.SUPER_ADMIN),
  deleteUser,
);

module.exports = router;

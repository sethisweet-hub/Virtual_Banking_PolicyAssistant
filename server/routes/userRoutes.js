
const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
  getUsers,
  getUserStats,
  getPendingCustomers,
  getCustomerById,
  updateUserProfile,
  approveCustomer,
  rejectCustomer,
  toggleCustomerStatus,
  deleteUser,
} = require("../controllers/userController");

// Logged-in user: update own profile
router.put("/profile", authMiddleware, updateUserProfile);

// Existing admin routes
router.get("/stats", getUserStats);
router.get("/", getUsers);
router.get("/pending", getPendingCustomers);
router.get("/:id", getCustomerById);
router.put("/:id/approve", approveCustomer);
router.put("/:id/reject", rejectCustomer);
router.put("/:id/status", toggleCustomerStatus);
router.delete("/:id", deleteUser);

module.exports = router;

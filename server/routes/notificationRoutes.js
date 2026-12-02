const express = require("express");

const router = express.Router();

const {
  createNotification,
  getAllNotifications,
  getUserNotifications,
  markNotificationAsRead,
  deleteNotification,
  deleteAllNotifications,
} = require("../controllers/notificationController");


// ======================================================
// ADMIN - CREATE NOTIFICATION
// ======================================================

router.post(
  "/",
  createNotification
);


// ======================================================
// ADMIN - GET ALL NOTIFICATIONS
// ======================================================

router.get(
  "/",
  getAllNotifications
);


// ======================================================
// USER - GET NOTIFICATIONS
// ======================================================

router.get(
  "/user/:userId",
  getUserNotifications
);


// ======================================================
// MARK AS READ
// ======================================================

router.put(
  "/:id/read",
  markNotificationAsRead
);


// ======================================================
// DELETE ALL
// ======================================================

router.delete(
  "/all",
  deleteAllNotifications
);


// ======================================================
// DELETE ONE
// ======================================================

router.delete(
  "/:id",
  deleteNotification
);


module.exports = router;
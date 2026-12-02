const express = require("express");

const router = express.Router();

const {
  addFeedback,
  getAllFeedback,
  getFeedbackStats,
} = require("../controllers/feedbackController");


// USER
router.post(
  "/",
  addFeedback
);


// ADMIN
router.get(
  "/",
  getAllFeedback
);


router.get(
  "/stats",
  getFeedbackStats
);


module.exports = router;
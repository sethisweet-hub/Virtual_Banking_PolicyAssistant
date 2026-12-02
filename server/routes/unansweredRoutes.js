const express = require("express");

const router = express.Router();

const {
  getUnansweredQuestions,
  resolveQuestion,
  deleteUnansweredQuestion,
} = require("../controllers/unansweredController");


// GET ALL
router.get(
  "/",
  getUnansweredQuestions
);


// RESOLVE
router.put(
  "/:id/resolve",
  resolveQuestion
);


// DELETE
router.delete(
  "/:id",
  deleteUnansweredQuestion
);


module.exports = router;
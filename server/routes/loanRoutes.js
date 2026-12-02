const express = require("express");

const {
  createLoanApplication,
  getAllLoanApplications,
  getUserLoanApplications,
  getLoanApplicationById,
  updateLoanApplication,
  deleteLoanApplication,
} = require("../controllers/loanController");

const router = express.Router();

// User submits application
router.post("/", createLoanApplication);

// Admin gets all applications
router.get("/", getAllLoanApplications);

// User gets own applications
router.get("/user/:userId", getUserLoanApplications);

// Get one application
router.get("/:id", getLoanApplicationById);

// Admin updates application
router.put("/:id", updateLoanApplication);

// Admin deletes application
router.delete("/:id", deleteLoanApplication);

module.exports = router;
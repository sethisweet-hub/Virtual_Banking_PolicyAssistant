const express = require("express");

const {
  getReportSummary,
  getUserReport,
  getPolicyReport,
  getChatReport,
  getAIPerformanceReport,
  exportCSV,
  exportExcel,
  exportPDF,
} = require("../controllers/reportController");

const router = express.Router();

// Summary
router.get("/summary", getReportSummary);

// Individual reports
router.get("/users", getUserReport);
router.get("/policies", getPolicyReport);
router.get("/chats", getChatReport);
router.get("/ai-performance", getAIPerformanceReport);

// Export
router.get("/export/csv/:type", exportCSV);
router.get("/export/excel/:type", exportExcel);
router.get("/export/pdf/:type", exportPDF);

module.exports = router;
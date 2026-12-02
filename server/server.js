const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");

const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const chatRoutes = require("./routes/chatRoutes");
const policyRoutes = require("./routes/policyRoutes");
const userRoutes = require("./routes/userRoutes");
const reportRoutes = require("./routes/reportRoutes");
const notificationRoutes = require("./routes/notificationRoutes");
const contactRoutes = require("./routes/contactRoutes");
const feedbackRoutes = require("./routes/feedbackRoutes");
const unansweredRoutes = require("./routes/unansweredRoutes");
const loanRoutes = require("./routes/loanRoutes");

dotenv.config();

const app = express();

// ==========================
// DATABASE
// ==========================

connectDB();

// ==========================
// MIDDLEWARE
// ==========================

app.use(cors());

app.use(express.json());

// ==========================
// STATIC UPLOADED FILES
// ==========================

app.use(
  "/uploads",
  express.static(path.join(__dirname, "uploads"))
);

// ==========================
// ROUTES
// ==========================

app.use("/api/auth", authRoutes);

app.use("/api/chat", chatRoutes);

app.use("/api/policies", policyRoutes);

app.use("/api/users", userRoutes);

app.use("/api/reports", reportRoutes);

app.use("/api/notifications", notificationRoutes);

app.use("/api/contact", contactRoutes);

app.use("/api/feedback", feedbackRoutes);

app.use("/api/unanswered", unansweredRoutes);

app.use("/api/loans", loanRoutes);

// ==========================
// TEST ROUTE
// ==========================

app.get("/", (req, res) => {
  res.json({
    message: "Virtual Banking Assistant API is running",
  });
});

// ==========================
// SERVER
// ==========================

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
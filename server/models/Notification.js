const mongoose = require("mongoose");

const notificationSchema = new mongoose.Schema(
  {
    // User who receives notification
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    // Notification title
    title: {
      type: String,
      required: true,
      trim: true,
    },

    // Notification message
    message: {
      type: String,
      required: true,
      trim: true,
    },

    // Notification type
    type: {
  type: String,
  enum: [
    "General",
    "Policy",
    "Security",
    "Maintenance",
    "KYC",
    "Loan",
    "Credit Card",
    "Account"
  ],
  default: "General",
  required: true
},

    // Read/unread status
    isRead: {
      type: Boolean,
      default: false,
    },

    // Admin-created notification
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "Notification",
  notificationSchema
);
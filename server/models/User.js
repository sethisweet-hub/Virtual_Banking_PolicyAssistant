
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    // ==========================
    // BASIC INFORMATION
    // ==========================

    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    // ==========================
    // BANK INFORMATION
    // Optional during registration
    // ==========================

    customerId: {
      type: String,
      unique: true,
      sparse: true,
      trim: true,
    },

    bankAccountNumber: {
      type: String,
      unique: true,
      sparse: true,
      trim: true,
    },

    bankName: {
      type: String,
      trim: true,
    },

    registeredMobile: {
      type: String,
      trim: true,
    },

    dateOfBirth: {
      type: Date,
    },

    // ==========================
    // VERIFICATION
    // ==========================

    accountVerified: {
      type: Boolean,
      default: false,
    },

    verificationStatus: {
      type: String,
      enum: ["Pending", "Approved", "Rejected"],
      default: "Pending",
    },

    verificationRemarks: {
      type: String,
      default: "",
    },

    verifiedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    verifiedAt: {
      type: Date,
      default: null,
    },

    // ==========================
    // ACCOUNT STATUS
    // ==========================

    isActive: {
      type: Boolean,
      default: true,
    },

    // ==========================
    // PASSWORD
    // ==========================

    password: {
      type: String,
      required: true,
    },

    // ==========================
    // ROLE
    // ==========================

    role: {
      type: String,
      enum: [
        "user",
        "admin",
        "manager",
        "cashier",
        "kyc_officer",
        "loan_officer",
      ],
      default: "user",
    },
  },
  {
    timestamps: true,
  }
);

// =====================================================
// MONGOOSE MODEL
// =====================================================

const User = mongoose.model("User", userSchema);

// =====================================================
// EXPORT MODEL
// =====================================================

module.exports = User;

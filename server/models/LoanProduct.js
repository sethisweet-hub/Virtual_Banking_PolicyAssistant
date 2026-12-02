const mongoose = require("mongoose");

const loanProductSchema = new mongoose.Schema(
  {
    // ==========================
    // LOAN NAME
    // ==========================
    name: {
      type: String,
      required: true,
      trim: true,
    },

    // ==========================
    // CATEGORY
    // ==========================
    category: {
      type: String,
      required: true,
      trim: true,
    },

    // ==========================
    // AGE REQUIREMENT
    // ==========================
    minimumAge: {
      type: Number,
      required: true,
    },

    maximumAge: {
      type: Number,
      default: null,
    },

    // ==========================
    // INCOME REQUIREMENT
    // ==========================
    minimumIncome: {
      type: Number,
      required: true,
    },

    // ==========================
    // EMPLOYMENT
    // ==========================
    employmentTypes: {
      type: [String],
      default: [],
    },

    // ==========================
    // PURPOSE
    // ==========================
    purpose: {
      type: String,
      required: true,
      trim: true,
    },

    // ==========================
    // COLLATERAL
    // ==========================
    collateralRequired: {
      type: Boolean,
      default: false,
    },

    // ==========================
    // MAXIMUM LOAN
    // ==========================
    maximumAmount: {
      type: Number,
      default: 0,
    },

    // ==========================
    // INTEREST RATE
    // ==========================
    interestRate: {
      type: Number,
      default: 0,
    },

    // ==========================
    // STATUS
    // ==========================
    status: {
      type: String,
      enum: ["Active", "Inactive"],
      default: "Active",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "LoanProduct",
  loanProductSchema
);
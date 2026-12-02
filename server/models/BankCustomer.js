const mongoose = require("mongoose");

const bankCustomerSchema = new mongoose.Schema(
  {
    // ==========================
    // CUSTOMER ID
    // ==========================
    customerId: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    // ==========================
    // CUSTOMER NAME
    // ==========================
    name: {
      type: String,
      required: true,
      trim: true,
    },

    // ==========================
    // BANK
    // ==========================
    bankName: {
      type: String,
      default: "Indian National Bank",
      immutable: true,
    },

    // ==========================
    // ACCOUNT NUMBER
    // ==========================
    accountNumber: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    // ==========================
    // REGISTERED MOBILE
    // ==========================
    registeredMobile: {
      type: String,
      required: true,
      trim: true,
    },

    // ==========================
    // DATE OF BIRTH
    // ==========================
    dateOfBirth: {
      type: Date,
      required: true,
    },

    // ==========================
    // ACCOUNT TYPE
    // ==========================
    accountType: {
      type: String,
      enum: ["Savings", "Current"],
      default: "Savings",
    },

    // ==========================
    // ACCOUNT STATUS
    // ==========================
    accountStatus: {
      type: String,
      enum: ["Active", "Inactive", "Blocked"],
      default: "Active",
    },

    // ==========================
    // BRANCH
    // ==========================
    branch: {
      type: String,
      required: true,
      trim: true,
    },

    // ==========================
    // CITY
    // ==========================
    city: {
      type: String,
      required: true,
      trim: true,
    },

    // ==========================
    // STATE
    // ==========================
    state: {
      type: String,
      required: true,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "BankCustomer",
  bankCustomerSchema
);
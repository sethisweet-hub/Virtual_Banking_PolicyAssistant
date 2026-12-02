const mongoose = require("mongoose");

const loanApplicationSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    customerId: {
      type: String,
      default: "",
    },

    applicantName: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },

    mobile: {
      type: String,
      required: true,
      trim: true,
    },

    loanType: {
      type: String,
      required: true,
      enum: [
        "Personal Loan",
        "Home Loan",
        "Education Loan",
        "Car Loan",
      ],
    },

    loanAmount: {
      type: Number,
      required: true,
    },

    tenure: {
      type: Number,
      required: true,
    },

    purpose: {
      type: String,
      default: "",
    },

    monthlyIncome: {
      type: Number,
      default: 0,
    },

    employmentType: {
      type: String,
      default: "",
    },

    address: {
      type: String,
      default: "",
    },

    documents: [
      {
        name: {
          type: String,
          required: true,
        },

        submitted: {
          type: Boolean,
          default: false,
        },

        fileName: {
          type: String,
          default: "",
        },
      },
    ],

    status: {
      type: String,
      enum: [
        "Pending",
        "Under Review",
        "Approved",
        "Rejected",
      ],
      default: "Pending",
    },

    rejectionReason: {
      type: String,
      default: "",
    },

    adminRemark: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "LoanApplication",
  loanApplicationSchema
);
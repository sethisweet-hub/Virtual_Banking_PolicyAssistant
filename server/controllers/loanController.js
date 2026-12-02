const LoanApplication = require("../models/LoanApplication");

// =====================================================
// CREATE LOAN APPLICATION
// =====================================================

const createLoanApplication = async (req, res) => {
  try {
    const {
      userId,
      customerId,
      applicantName,
      email,
      mobile,
      loanType,
      loanAmount,
      tenure,
      purpose,
      monthlyIncome,
      employmentType,
      address,
      documents,
    } = req.body;

    // Validate required fields
    if (
      !userId ||
      !applicantName ||
      !email ||
      !mobile ||
      !loanType ||
      !loanAmount ||
      !tenure
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required loan application details",
      });
    }

    const application = new LoanApplication({
      userId,
      customerId: customerId || "",
      applicantName,
      email,
      mobile,
      loanType,
      loanAmount,
      tenure,
      purpose: purpose || "",
      monthlyIncome: monthlyIncome || 0,
      employmentType: employmentType || "",
      address: address || "",
      documents: documents || [],
      status: "Pending",
    });

    const savedApplication = await application.save();

    res.status(201).json({
      success: true,
      message: "Loan application submitted successfully",
      application: savedApplication,
    });
  } catch (error) {
    console.error("Create Loan Application Error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to submit loan application",
      error: error.message,
    });
  }
};

// =====================================================
// GET ALL LOAN APPLICATIONS
// ADMIN
// =====================================================

const getAllLoanApplications = async (req, res) => {
  try {
    const applications = await LoanApplication.find()
      .populate("userId", "name email customerId")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      applications,
    });
  } catch (error) {
    console.error("Get All Loan Applications Error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch loan applications",
      error: error.message,
    });
  }
};

// =====================================================
// GET USER LOAN APPLICATIONS
// =====================================================

const getUserLoanApplications = async (req, res) => {
  try {
    const { userId } = req.params;

    const applications = await LoanApplication.find({
      userId,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      applications,
    });
  } catch (error) {
    console.error("Get User Loan Applications Error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch your loan applications",
      error: error.message,
    });
  }
};

// =====================================================
// GET SINGLE LOAN APPLICATION
// =====================================================

const getLoanApplicationById = async (req, res) => {
  try {
    const { id } = req.params;

    const application = await LoanApplication.findById(id).populate(
      "userId",
      "name email customerId"
    );

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Loan application not found",
      });
    }

    res.status(200).json({
      success: true,
      application,
    });
  } catch (error) {
    console.error("Get Loan Application Error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch loan application",
      error: error.message,
    });
  }
};

// =====================================================
// UPDATE LOAN APPLICATION
// ADMIN
// =====================================================

const updateLoanApplication = async (req, res) => {
  try {
    const { id } = req.params;

    const {
      status,
      rejectionReason,
      adminRemark,
    } = req.body;

    const application = await LoanApplication.findById(id);

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Loan application not found",
      });
    }

    // Update only the fields provided
    if (status !== undefined) {
      application.status = status;
    }

    if (rejectionReason !== undefined) {
      application.rejectionReason = rejectionReason;
    }

    if (adminRemark !== undefined) {
      application.adminRemark = adminRemark;
    }

    const updatedApplication = await application.save();

    res.status(200).json({
      success: true,
      message: "Loan application updated successfully",
      application: updatedApplication,
    });
  } catch (error) {
    console.error("Update Loan Application Error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to update loan application",
      error: error.message,
    });
  }
};

// =====================================================
// DELETE LOAN APPLICATION
// =====================================================

const deleteLoanApplication = async (req, res) => {
  try {
    const { id } = req.params;

    const application = await LoanApplication.findByIdAndDelete(id);

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Loan application not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Loan application deleted successfully",
    });
  } catch (error) {
    console.error("Delete Loan Application Error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to delete loan application",
      error: error.message,
    });
  }
};

// =====================================================
// EXPORT ALL CONTROLLERS
// =====================================================

module.exports = {
  createLoanApplication,
  getAllLoanApplications,
  getUserLoanApplications,
  getLoanApplicationById,
  updateLoanApplication,
  deleteLoanApplication,
};
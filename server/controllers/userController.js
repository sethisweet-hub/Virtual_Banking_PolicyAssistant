
const User = require("../models/User");

// =====================================================
// GET ALL CUSTOMERS
// =====================================================
const getUsers = async (req, res) => {
  try {
    const users = await User.find({ role: "user" })
      .select("-password")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      users,
      totalUsers: users.length,
    });
  } catch (error) {
    console.error("GET USERS ERROR:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// =====================================================
// GET CUSTOMER STATISTICS
// =====================================================
const getUserStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments({ role: "user" });
    const activeUsers = await User.countDocuments({
      role: "user",
      isActive: true,
    });
    const verifiedUsers = await User.countDocuments({
      role: "user",
      verificationStatus: "Approved",
      accountVerified: true,
    });
    const pendingUsers = await User.countDocuments({
      role: "user",
      verificationStatus: "Pending",
    });
    const rejectedUsers = await User.countDocuments({
      role: "user",
      verificationStatus: "Rejected",
    });

    res.status(200).json({
      success: true,
      totalUsers,
      activeUsers,
      verifiedUsers,
      pendingUsers,
      rejectedUsers,
    });
  } catch (error) {
    console.error("GET USER STATS ERROR:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// =====================================================
// GET PENDING CUSTOMERS
// =====================================================
const getPendingCustomers = async (req, res) => {
  try {
    const users = await User.find({
      role: "user",
      verificationStatus: "Pending",
    })
      .select("-password")
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, users });
  } catch (error) {
    console.error("GET PENDING CUSTOMERS ERROR:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// =====================================================
// GET SINGLE CUSTOMER (ADMIN ROUTE)
// =====================================================
const getCustomerById = async (req, res) => {
  try {
    const user = await User.findOne({
      _id: req.params.id,
      role: "user",
    }).select("-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "Customer not found.",
      });
    }

    res.status(200).json({ success: true, user });
  } catch (error) {
    console.error("GET CUSTOMER ERROR:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// =====================================================
// UPDATE LOGGED-IN USER PROFILE
// =====================================================
const updateUserProfile = async (req, res) => {
  try {
    const userId = req.user.id;

    const {
      name,
      bankAccountNumber,
      bankName,
      registeredMobile,
      dateOfBirth,
      customerId,
    } = req.body;

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found. Please login again.",
      });
    }

    // Update only the fields allowed in the profile form.
    if (typeof name === "string") {
      const cleanName = name.trim();

      if (!cleanName) {
        return res.status(400).json({
          success: false,
          message: "Name cannot be empty.",
        });
      }

      user.name = cleanName;
    }

    if (typeof bankAccountNumber === "string") {
      const accountNumber = bankAccountNumber.trim();
      user.bankAccountNumber = accountNumber || undefined;
    }

    if (typeof bankName === "string") {
      user.bankName = bankName.trim();
    }

    if (typeof registeredMobile === "string") {
      user.registeredMobile = registeredMobile.trim();
    }

    if (typeof dateOfBirth === "string") {
      user.dateOfBirth = dateOfBirth.trim() || undefined;
    }

    if (typeof customerId === "string") {
      user.customerId = customerId.trim() || undefined;
    }

    await user.save();

    res.status(200).json({
      success: true,
      message: "Profile updated successfully.",
      user: {
        _id: user._id,
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        customerId: user.customerId || "",
        bankAccountNumber: user.bankAccountNumber || "",
        bankName: user.bankName || "",
        registeredMobile: user.registeredMobile || "",
        dateOfBirth: user.dateOfBirth || "",
        accountVerified: user.accountVerified,
        verificationStatus: user.verificationStatus,
        isActive: user.isActive,
      },
    });
  } catch (error) {
    console.error("UPDATE PROFILE ERROR:", error);

    if (error.code === 11000) {
      const field = Object.keys(error.keyPattern || {})[0];

      return res.status(409).json({
        success: false,
        message: field === "bankAccountNumber"
          ? "This bank account number is already registered."
          : field === "customerId"
            ? "This customer ID is already registered."
            : "This value is already registered.",
      });
    }

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =====================================================
// APPROVE CUSTOMER
// =====================================================
const approveCustomer = async (req, res) => {
  try {
    const { id } = req.params;
    const { remarks } = req.body;

    const customer = await User.findOne({ _id: id, role: "user" });

    if (!customer) {
      return res.status(404).json({
        success: false,
        message: "Customer not found.",
      });
    }

    if (
      customer.verificationStatus === "Approved" &&
      customer.accountVerified === true
    ) {
      return res.status(400).json({
        success: false,
        message: "Customer is already approved.",
      });
    }

    customer.verificationStatus = "Approved";
    customer.accountVerified = true;
    customer.verificationRemarks =
      remarks || "Customer details verified by administrator.";
    customer.verifiedBy = req.user ? req.user.id : null;
    customer.verifiedAt = new Date();
    customer.isActive = true;

    await customer.save();

    console.log("CUSTOMER APPROVED:", customer.email);

    res.status(200).json({
      success: true,
      message: "Customer account approved successfully.",
      user: {
        id: customer._id,
        name: customer.name,
        email: customer.email,
        customerId: customer.customerId,
        verificationStatus: customer.verificationStatus,
        accountVerified: customer.accountVerified,
        verificationRemarks: customer.verificationRemarks,
      },
    });
  } catch (error) {
    console.error("APPROVE CUSTOMER ERROR:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// =====================================================
// REJECT CUSTOMER
// =====================================================
const rejectCustomer = async (req, res) => {
  try {
    const { id } = req.params;
    const { remarks } = req.body;

    const customer = await User.findOne({ _id: id, role: "user" });

    if (!customer) {
      return res.status(404).json({
        success: false,
        message: "Customer not found.",
      });
    }

    customer.verificationStatus = "Rejected";
    customer.accountVerified = false;
    customer.verificationRemarks =
      remarks || "Customer verification rejected by administrator.";
    customer.verifiedBy = req.user ? req.user.id : null;
    customer.verifiedAt = new Date();

    await customer.save();

    console.log("CUSTOMER REJECTED:", customer.email);

    res.status(200).json({
      success: true,
      message: "Customer verification rejected.",
      user: {
        id: customer._id,
        name: customer.name,
        email: customer.email,
        customerId: customer.customerId,
        verificationStatus: customer.verificationStatus,
        accountVerified: customer.accountVerified,
        verificationRemarks: customer.verificationRemarks,
      },
    });
  } catch (error) {
    console.error("REJECT CUSTOMER ERROR:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// =====================================================
// ACTIVATE / DEACTIVATE CUSTOMER
// =====================================================
const toggleCustomerStatus = async (req, res) => {
  try {
    const customer = await User.findOne({
      _id: req.params.id,
      role: "user",
    });

    if (!customer) {
      return res.status(404).json({
        success: false,
        message: "Customer not found.",
      });
    }

    customer.isActive = !customer.isActive;
    await customer.save();

    res.status(200).json({
      success: true,
      message: customer.isActive
        ? "Customer account activated."
        : "Customer account deactivated.",
      isActive: customer.isActive,
    });
  } catch (error) {
    console.error("TOGGLE CUSTOMER STATUS ERROR:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// =====================================================
// DELETE CUSTOMER
// =====================================================
const deleteUser = async (req, res) => {
  try {
    const user = await User.findOne({
      _id: req.params.id,
      role: "user",
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "Customer not found.",
      });
    }

    await User.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Customer deleted successfully.",
    });
  } catch (error) {
    console.error("DELETE USER ERROR:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// =====================================================
// EXPORT
// =====================================================
module.exports = {
  getUsers,
  getUserStats,
  getPendingCustomers,
  getCustomerById,
  updateUserProfile,
  approveCustomer,
  rejectCustomer,
  toggleCustomerStatus,
  deleteUser,
};

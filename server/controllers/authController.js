
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const validator = require("validator");
const jwt = require("jsonwebtoken");

// =====================================================
// REGISTER USER
// Required fields: Name, Email, Password
// =====================================================

const registerUser = async (req, res) => {
  try {
    console.log("========== USER REGISTRATION ==========");

    const { name, email, password } = req.body;

    // Validate required fields
    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Name, email and password are required.",
      });
    }

    // Validate name
    if (typeof name !== "string" || !name.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid name.",
      });
    }

    // Validate email
    if (
      typeof email !== "string" ||
      !validator.isEmail(email.trim())
    ) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address.",
      });
    }

    // Validate password type
    if (typeof password !== "string") {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid password.",
      });
    }

    // Password must contain:
    // 8 characters, uppercase, lowercase, number, special character
    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

    if (!passwordRegex.test(password)) {
      return res.status(400).json({
        success: false,
        message:
          "Password must contain at least 8 characters, uppercase, lowercase, number and special character.",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    // Check whether email already exists
    const existingUser = await User.findOne({
      email: normalizedEmail,
    });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "Email is already registered.",
      });
    }

    // Hash password before saving
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user while preserving existing bank-related fields
    const user = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      password: hashedPassword,

      // Public registration always creates a normal user
      role: "user",

      // Preserve existing account-verification functionality
      accountVerified: false,
      verificationStatus: "Pending",
      verificationRemarks:
        "Registration submitted. Bank details can be added later.",
      verifiedBy: null,
      verifiedAt: null,
      isActive: true,
    });

    console.log("USER REGISTERED SUCCESSFULLY:", user.email);

    return res.status(201).json({
      success: true,
      message: "Registration successful. Please log in.",
      user: {
        id: user._id,
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        accountVerified: user.accountVerified,
        verificationStatus: user.verificationStatus,
        isActive: user.isActive,
      },
    });
  } catch (error) {
    console.error("========== REGISTRATION ERROR ==========");
    console.error(error);

    // Handle duplicate database fields safely
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: "This email or another unique field is already registered.",
      });
    }

    // Handle model validation errors
    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    return res.status(500).json({
      success: false,
      message: "Registration failed. Please try again.",
    });
  }
};

// =====================================================
// LOGIN USER / ADMIN
// =====================================================

const loginUser = async (req, res) => {
  try {
    console.log("========== LOGIN ==========");

    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required.",
      });
    }

    if (typeof email !== "string" || typeof password !== "string") {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email and password.",
      });
    }

    // Find user by email
    const user = await User.findOne({
      email: email.trim().toLowerCase(),
    });

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    // Check password
    const passwordMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!passwordMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    // Preserve existing login behavior.
    // Account-verification restrictions remain disabled,
    // as they were in your original controller.

    // Generate JWT token
    const token = jwt.sign(
      {
        id: user._id,
        email: user.email,
        role: user.role,
      },
      process.env.JWT_SECRET || "virtual-banking-secret",
      {
        expiresIn: "7d",
      }
    );

    console.log("LOGIN SUCCESSFUL:", user.email);

    return res.status(200).json({
      success: true,
      message: "Login successful.",
      token,
      user: {
        id: user._id,
        _id: user._id,
        name: user.name,
        email: user.email,

        // These fields are retained for existing pages
        customerId: user.customerId,
        bankAccountNumber: user.bankAccountNumber,
        bankName: user.bankName,
        registeredMobile: user.registeredMobile,

        role: user.role,
        accountVerified: user.accountVerified,
        verificationStatus: user.verificationStatus,
        isActive: user.isActive,
      },
    });
  } catch (error) {
    console.error("========== LOGIN ERROR ==========");
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Login failed. Please try again.",
    });
  }
};

// =====================================================
// EXPORT
// =====================================================

module.exports = {
  registerUser,
  loginUser,
};

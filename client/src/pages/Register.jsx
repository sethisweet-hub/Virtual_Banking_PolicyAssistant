
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  FaUser,
  FaEnvelope,
  FaLock,
  FaUniversity,
} from "react-icons/fa";

import { registerUser } from "../services/authService";
import "../styles/Register.css";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [loading, setLoading] = useState(false);

  // HANDLE INPUT
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  // PASSWORD VALIDATION
  const validatePassword = (password) => {
    if (password.length < 8) {
      return "Password must contain at least 8 characters.";
    }

    if (!/[A-Z]/.test(password)) {
      return "Password must contain at least one uppercase letter (A-Z).";
    }

    if (!/[a-z]/.test(password)) {
      return "Password must contain at least one lowercase letter (a-z).";
    }

    if (!/[0-9]/.test(password)) {
      return "Password must contain at least one number (0-9).";
    }

    if (!/[^A-Za-z0-9]/.test(password)) {
      return "Password must contain at least one special character, such as @, # or !.";
    }

    if (/\s/.test(password)) {
      return "Password must not contain spaces.";
    }

    return "";
  };

  // REGISTER USER
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      alert("Please enter your full name.");
      return;
    }

    if (!formData.email.trim()) {
      alert("Please enter your email address.");
      return;
    }

    const passwordError = validatePassword(formData.password);

    if (passwordError) {
      alert(passwordError);
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    try {
      setLoading(true);

      const registrationData = {
        name: formData.name.trim(),
        email: formData.email.trim().toLowerCase(),
        password: formData.password,
      };

      const response = await registerUser(registrationData);

      alert(
        response?.message || "Registration successful! Please log in."
      );

      navigate("/login");
    } catch (error) {
      console.error("REGISTRATION FAILED:", error);

      const message =
        error.response?.data?.message ||
        error.message ||
        "Registration failed. Please try again.";

      alert(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-page">
      <div className="register-card">
        <div className="register-logo">
          <FaUniversity />
          <h2>Virtual Banking Policy Assistant</h2>
        </div>

        <h1>Create Account</h1>

        <p className="subtitle">
          Create your account to access the AI Banking Assistant
        </p>

        <form onSubmit={handleSubmit}>
          {/* FULL NAME */}
          <div className="input-group">
            <FaUser className="input-icon" />

            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              autoComplete="name"
              required
            />
          </div>

          {/* EMAIL */}
          <div className="input-group">
            <FaEnvelope className="input-icon" />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              autoComplete="email"
              required
            />
          </div>

          {/* PASSWORD */}
          <div className="input-group">
            <FaLock className="input-icon" />

            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              autoComplete="new-password"
              minLength={8}
              required
            />
          </div>

          {/* CONFIRM PASSWORD */}
          <div className="input-group">
            <FaLock className="input-icon" />

            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              value={formData.confirmPassword}
              onChange={handleChange}
              autoComplete="new-password"
              required
            />
          </div>

          {/* PASSWORD RULES */}
          <p
            style={{
              fontSize: "12px",
              color: "#666",
              marginTop: "-5px",
              marginBottom: "15px",
              lineHeight: "1.7",
            }}
          >
            Password requirements:
            <br />
            • At least 8 characters
            <br />
            • One uppercase and one lowercase letter
            <br />
            • One number and one special character
            <br />
            • No spaces
          </p>

          {/* BANK DETAILS INFORMATION */}
          <div
            style={{
              background: "#f4f8ff",
              padding: "12px",
              borderRadius: "8px",
              marginBottom: "15px",
              fontSize: "13px",
              color: "#555",
            }}
          >
            <strong>Bank Details</strong>

            <p style={{ marginBottom: 0 }}>
              You can add your bank details later in your profile.
              Registration requires only your name, email and password.
            </p>
          </div>

          {/* REGISTER BUTTON */}
          <button
            className="register-btn"
            type="submit"
            disabled={loading}
          >
            {loading ? "Registering..." : "Register"}
          </button>
        </form>

        {/* LOGIN LINK */}
        <p className="bottom-text">
          Already have an account?
          <Link to="/login"> Login</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaEnvelope,
  FaLock,
  FaUniversity
} from "react-icons/fa";

import "../styles/Login.css";
import { loginUser } from "../services/authService";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      // Login API
      const response = await loginUser({
        email,
        password,
      });

      console.log("Login Response:", response);
      console.log("Logged in User:", response.user);
      console.log("User Role:", response.user?.role);

      // Store token
      localStorage.setItem("token", response.token);

      // Store user information
      localStorage.setItem(
        "user",
        JSON.stringify(response.user)
      );

      alert("Login Successful");

      // Redirect according to user role
      if (response.user?.role === "admin") {
        console.log("Redirecting to Admin Dashboard");
        navigate("/admin/dashboard");
      } else {
        console.log("Redirecting to User Dashboard");
        navigate("/dashboard");
      }

    } catch (error) {
      console.error("Login Error:", error);

      alert(
        error.response?.data?.message ||
        "Login Failed"
      );
    }
  };

  return (
    <div className="login-page">

      <div className="login-card">

        {/* Logo */}
        <div className="login-logo">
          <FaUniversity />

          <h2>
            Virtual Banking Policy Assistant
          </h2>
        </div>

        {/* Heading */}
        <h1>Welcome Back</h1>

        <p className="subtitle">
          Login to continue to your account
        </p>

        {/* Login Form */}
        <form onSubmit={handleLogin}>

          {/* Email */}
          <div className="input-group">

            <FaEnvelope className="input-icon" />

            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

          </div>

          {/* Password */}
          <div className="input-group">

            <FaLock className="input-icon" />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

          </div>

          {/* Login Options */}
          <div className="login-options">

            <label>
              <input type="checkbox" />
              Remember Me
            </label>

            <Link to="/forgot-password">
              Forgot Password?
            </Link>

          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="login-btn"
          >
            Login
          </button>

        </form>

        {/* Divider */}
        <div className="divider">
          <span>OR</span>
        </div>

        {/* Register */}
        <p className="bottom-text">
          Don't have an account?{" "}

          <Link to="/register">
            Register
          </Link>
        </p>

      </div>

    </div>
  );
}

export default Login;
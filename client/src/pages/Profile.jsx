
import { useEffect, useState } from "react";
import axios from "axios";
import {
  FaUser,
  FaEnvelope,
  FaSave,
  FaUniversity,
} from "react-icons/fa";

import Sidebar from "../components/Sidebar";
import "../styles/Profile.css";

const API_URL = "http://localhost:5000/api/users/profile";

function Profile() {
  const [user, setUser] = useState({
    id: "",
    name: "",
    email: "",
    role: "user",
    customerId: "",
    bankAccountNumber: "",
    bankName: "",
    registeredMobile: "",
    dateOfBirth: "",
  });

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [loading, setLoading] = useState(false);

  // =====================================
  // LOAD USER DETAILS
  // =====================================
  useEffect(() => {
    try {
      const storedUser = JSON.parse(
        localStorage.getItem("user") || "null"
      );

      if (storedUser) {
        setUser({
          id: storedUser.id || storedUser._id || "",
          name: storedUser.name || "",
          email: storedUser.email || "",
          role: storedUser.role || "user",
          customerId: storedUser.customerId || "",
          bankAccountNumber: storedUser.bankAccountNumber || "",
          bankName: storedUser.bankName || "",
          registeredMobile: storedUser.registeredMobile || "",
          dateOfBirth: storedUser.dateOfBirth
            ? String(storedUser.dateOfBirth).slice(0, 10)
            : "",
        });
      }
    } catch (error) {
      console.error("LOAD PROFILE ERROR:", error);
      setMessage("Unable to load saved profile details.");
      setMessageType("error");
    }
  }, []);

  // =====================================
  // HANDLE INPUT CHANGES
  // =====================================
  const handleChange = (e) => {
    const { name, value } = e.target;

    setUser((previousUser) => ({
      ...previousUser,
      [name]: value,
    }));

    setMessage("");
    setMessageType("");
  };

  // =====================================
  // VALIDATE DATE OF BIRTH
  // =====================================
  const validateDateOfBirth = (dateOfBirth) => {
    if (!dateOfBirth) {
      return "";
    }

    // Check that the date is valid and not in the future.
    const dob = new Date(`${dateOfBirth}T00:00:00`);
    const today = new Date();

    if (
      Number.isNaN(dob.getTime()) ||
      dob.getFullYear() !== Number(dateOfBirth.slice(0, 4)) ||
      dob.getMonth() + 1 !== Number(dateOfBirth.slice(5, 7)) ||
      dob.getDate() !== Number(dateOfBirth.slice(8, 10))
    ) {
      return "Please enter a valid date of birth.";
    }

    today.setHours(0, 0, 0, 0);

    if (dob > today) {
      return "Date of birth cannot be in the future.";
    }

    // Calculate exact age, including month and day.
    let age = today.getFullYear() - dob.getFullYear();

    const monthDifference = today.getMonth() - dob.getMonth();

    if (
      monthDifference < 0 ||
      (monthDifference === 0 && today.getDate() < dob.getDate())
    ) {
      age--;
    }

    if (age < 18) {
      return "You must be at least 18 years old to use this banking service.";
    }

    return "";
  };

  // =====================================
  // SAVE PROFILE TO MONGODB
  // =====================================
  const handleSave = async (e) => {
    e.preventDefault();

    setMessage("");
    setMessageType("");

    const name = user.name.trim();

    if (!name) {
      setMessage("Please enter your full name.");
      setMessageType("error");
      return;
    }

    // Validate DOB before sending any API request.
    const dobError = validateDateOfBirth(user.dateOfBirth);

if (dobError) {
  window.alert(dobError);
  setMessage(dobError);
  setMessageType("error");
  return;
}

    let currentUser;

    try {
      currentUser = JSON.parse(
        localStorage.getItem("user") || "null"
      );
    } catch {
      currentUser = null;
    }

    const token =
      localStorage.getItem("token") ||
      localStorage.getItem("authToken");

    if (!currentUser) {
      setMessage("User details not found. Please login again.");
      setMessageType("error");
      return;
    }

    if (!token) {
      setMessage(
        "Login token not found. Please login again."
      );
      setMessageType("error");
      return;
    }

    const profileData = {
      name,
      customerId: user.customerId.trim(),
      bankAccountNumber: user.bankAccountNumber.trim(),
      bankName: user.bankName.trim(),
      registeredMobile: user.registeredMobile.trim(),
      dateOfBirth: user.dateOfBirth,
    };

    try {
      setLoading(true);

      const response = await axios.put(API_URL, profileData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      if (!response.data.success) {
        setMessage(
          response.data.message || "Unable to update profile."
        );
        setMessageType("error");
        return;
      }

      const savedUser = response.data.user || {};

      const updatedUser = {
        ...currentUser,
        ...savedUser,
        id: savedUser._id || savedUser.id || currentUser.id || currentUser._id,
      };

      localStorage.setItem("user", JSON.stringify(updatedUser));

      setUser((previousUser) => ({
        ...previousUser,
        id: updatedUser.id || "",
        name: updatedUser.name || "",
        email: updatedUser.email || "",
        role: updatedUser.role || "user",
        customerId: updatedUser.customerId || "",
        bankAccountNumber: updatedUser.bankAccountNumber || "",
        bankName: updatedUser.bankName || "",
        registeredMobile: updatedUser.registeredMobile || "",
        dateOfBirth: updatedUser.dateOfBirth
          ? String(updatedUser.dateOfBirth).slice(0, 10)
          : "",
      }));

      setMessage(
        response.data.message || "Profile updated successfully."
      );
      setMessageType("success");
    } catch (error) {
      console.error(
        "SAVE PROFILE ERROR:",
        error.response?.data || error.message
      );

      setMessage(
        error.response?.data?.message ||
          "Unable to save profile. Please check the server and login session."
      );
      setMessageType("error");
    } finally {
      setLoading(false);
    }
  };

  // Today's date in local calendar format, not UTC.
  const today = new Date();
  const maxDate = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");

  return (
    <div className="profile-page">
      <Sidebar />

      <main className="profile-content">
        {/* HEADER */}
        <div className="profile-header">
          <div>
            <h1>My Profile</h1>
            <p>Manage your personal account information.</p>
          </div>

          <FaUser className="profile-header-icon" />
        </div>

        {/* PROFILE CARD */}
        <div className="profile-card">
          <div className="profile-avatar">
            <FaUser />
          </div>

          <h2>{user.name || "User"}</h2>
          <p>{user.email}</p>

          <span className="role-badge">
            {user.role === "admin"
              ? "Administrator"
              : "Banking User"}
          </span>
        </div>

        {/* ACCOUNT INFORMATION FORM */}
        <div className="profile-form-card">
          <h2>
            <FaUniversity />
            Account Information
          </h2>

          {message && (
            <div
              className={
                messageType === "success"
                  ? "profile-success"
                  : "profile-error"
              }
              role="alert"
              aria-live="polite"
            >
              {message}
            </div>
          )}

          <form onSubmit={handleSave} noValidate>
            {/* FULL NAME */}
            <div className="form-group">
              <label htmlFor="profile-name">Full Name</label>

              <div className="profile-input">
                <FaUser />

                <input
                  id="profile-name"
                  type="text"
                  name="name"
                  value={user.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                />
              </div>
            </div>

            {/* EMAIL */}
            <div className="form-group">
              <label htmlFor="profile-email">Email Address</label>

              <div className="profile-input">
                <FaEnvelope />

                <input
                  id="profile-email"
                  type="email"
                  value={user.email}
                  disabled
                />
              </div>

              <small>Email address cannot be changed.</small>
            </div>

            {/* ACCOUNT TYPE */}
            <div className="form-group">
              <label htmlFor="profile-role">Account Type</label>

              <div className="profile-input">
                <FaUniversity />

                <input
                  id="profile-role"
                  type="text"
                  value={
                    user.role === "admin"
                      ? "Administrator"
                      : "Banking User"
                  }
                  disabled
                />
              </div>
            </div>

            {/* BANK NAME */}
            <div className="form-group">
              <label htmlFor="bank-name">Bank Name</label>

              <div className="profile-input">
                <FaUniversity />

                <input
                  id="bank-name"
                  type="text"
                  name="bankName"
                  value={user.bankName}
                  onChange={handleChange}
                  placeholder="Enter bank name"
                />
              </div>
            </div>

            {/* BANK ACCOUNT NUMBER */}
            <div className="form-group">
              <label htmlFor="bank-account">
                Bank Account Number
              </label>

              <div className="profile-input">
                <FaUniversity />

                <input
                  id="bank-account"
                  type="text"
                  name="bankAccountNumber"
                  value={user.bankAccountNumber}
                  onChange={handleChange}
                  placeholder="Enter bank account number"
                />
              </div>
            </div>

            {/* CUSTOMER ID */}
            <div className="form-group">
              <label htmlFor="customer-id">Customer ID</label>

              <div className="profile-input">
                <FaUser />

                <input
                  id="customer-id"
                  type="text"
                  name="customerId"
                  value={user.customerId}
                  onChange={handleChange}
                  placeholder="Enter customer ID"
                />
              </div>
            </div>

            {/* REGISTERED MOBILE */}
            <div className="form-group">
              <label htmlFor="registered-mobile">
                Registered Mobile
              </label>

              <div className="profile-input">
                <FaUser />

                <input
                  id="registered-mobile"
                  type="tel"
                  name="registeredMobile"
                  value={user.registeredMobile}
                  onChange={handleChange}
                  placeholder="Enter registered mobile number"
                />
              </div>
            </div>

            {/* DATE OF BIRTH */}
            <div className="form-group">
              <label htmlFor="date-of-birth">Date of Birth</label>

              <div className="profile-input">
                <FaUser />

                <input
                  id="date-of-birth"
                  type="date"
                  name="dateOfBirth"
                  value={user.dateOfBirth}
                  onChange={handleChange}
                  max={maxDate}
                  aria-describedby="dob-help"
                />
              </div>

              <small id="dob-help">
                You must be at least 18 years old.
              </small>
            </div>

            {/* SAVE BUTTON */}
            <button
              type="submit"
              className="save-profile-btn"
              disabled={loading}
            >
              <FaSave />
              {loading ? "Saving..." : "Save Changes"}
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}

export default Profile;

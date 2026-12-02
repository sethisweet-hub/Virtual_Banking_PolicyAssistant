
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaUniversity,
  FaMoneyBillWave,
  FaArrowLeft,
} from "react-icons/fa";

import Sidebar from "../components/Sidebar";
import "../styles/LoanApplication.css";

function LoanApplication() {
  const navigate = useNavigate();

  const [user] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("user")) || {};
    } catch (error) {
      console.error("Unable to read logged-in user:", error);
      return {};
    }
  });

  const [formData, setFormData] = useState({
    loanType: "Personal Loan",
    loanAmount: "",
    tenure: "",
    purpose: "",
    monthlyIncome: "",
    employmentType: "Salaried",
    address: "",
  });

  const [loading, setLoading] = useState(false);

  // HANDLE INPUT CHANGE
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // SUBMIT LOAN APPLICATION
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    // VALIDATE REQUIRED FORM FIELDS
    if (!formData.loanAmount) {
      alert("Please enter the loan amount.");
      return;
    }

    if (!formData.tenure) {
      alert("Please enter the loan tenure.");
      return;
    }

    if (!formData.monthlyIncome) {
      alert("Please enter your monthly income.");
      return;
    }

    if (!formData.address.trim()) {
      alert("Please enter your current address.");
      return;
    }

    // CONVERT NUMERIC VALUES
    const loanAmount = Number(formData.loanAmount);
    const tenure = Number(formData.tenure);
    const monthlyIncome = Number(formData.monthlyIncome);

    if (!Number.isFinite(loanAmount) || loanAmount <= 0) {
      alert("Loan amount must be greater than 0.");
      return;
    }

    if (
      !Number.isInteger(tenure) ||
      tenure <= 0 ||
      tenure > 30
    ) {
      alert("Please enter a valid tenure between 1 and 30 years.");
      return;
    }

    if (
      !Number.isFinite(monthlyIncome) ||
      monthlyIncome <= 0
    ) {
      alert("Monthly income must be greater than 0.");
      return;
    }

    // READ USER DETAILS
    const userId = user._id || user.id || "";
    const applicantName = user.name || "";
    const email = user.email || "";

    // User model uses registeredMobile, not mobile
    const mobile = (
      user.registeredMobile ||
      user.mobile ||
      ""
    ).trim();

    // Check details required by the backend and model
    if (!userId || !applicantName || !email) {
      alert(
        "Your login details are incomplete. Please log in again."
      );
      return;
    }

    if (!mobile) {
      alert(
        "Your registered mobile number is missing. Please update your registered mobile number in your account before applying."
      );
      return;
    }

    try {
      setLoading(true);

      const applicationData = {
        userId,
        customerId: user.customerId || "",
        applicantName,
        email,
        mobile,
        loanType: formData.loanType,
        loanAmount,
        tenure,
        purpose: formData.purpose.trim(),
        monthlyIncome,
        employmentType: formData.employmentType,
        address: formData.address.trim(),
      };

      console.log(
        "Submitting loan application:",
        applicationData
      );

      const response = await fetch(
        "http://localhost:5000/api/loans",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(applicationData),
        }
      );

      const data = await response.json();

      console.log("Loan application response:", data);

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to submit loan application."
        );
      }

      alert("Loan application submitted successfully!");

      navigate("/loan-applications");
    } catch (error) {
      console.error(
        "Loan application submission error:",
        error
      );

      alert(
        error.message ||
          "Something went wrong while submitting the loan application."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="loan-application-page">
      {/* SIDEBAR */}
      <Sidebar />

      <main className="loan-application-content">
        {/* BACK BUTTON */}
        <button
          type="button"
          className="back-button"
          onClick={() => navigate("/dashboard")}
        >
          <FaArrowLeft />
          Back to Dashboard
        </button>

        {/* PAGE HEADER */}
        <div className="loan-page-header">
          <div>
            <h1>Apply for a Loan</h1>
            <p>
              Submit your loan application to Indian National Bank.
            </p>
          </div>

          <FaUniversity className="loan-header-icon" />
        </div>

        {/* LOAN APPLICATION FORM */}
        <form
          className="loan-application-card"
          onSubmit={handleSubmit}
        >
          {/* LOAN DETAILS */}
          <div className="section-title">
            <FaMoneyBillWave />
            <h2>Loan Details</h2>
          </div>

          <div className="form-grid">
            {/* LOAN TYPE */}
            <div className="form-group">
              <label htmlFor="loanType">Loan Type</label>

              <select
                id="loanType"
                name="loanType"
                value={formData.loanType}
                onChange={handleChange}
              >
                <option value="Personal Loan">
                  Personal Loan
                </option>
                <option value="Home Loan">Home Loan</option>
                <option value="Education Loan">
                  Education Loan
                </option>
                <option value="Car Loan">Car Loan</option>
              </select>
            </div>

            {/* LOAN AMOUNT */}
            <div className="form-group">
              <label htmlFor="loanAmount">
                Loan Amount (₹)
              </label>

              <input
                id="loanAmount"
                type="number"
                name="loanAmount"
                placeholder="Enter loan amount"
                min="1"
                required
                value={formData.loanAmount}
                onChange={handleChange}
              />
            </div>

            {/* TENURE */}
            <div className="form-group">
              <label htmlFor="tenure">Tenure (Years)</label>

              <input
                id="tenure"
                type="number"
                name="tenure"
                placeholder="Enter tenure"
                min="1"
                max="30"
                required
                value={formData.tenure}
                onChange={handleChange}
              />
            </div>

            {/* MONTHLY INCOME */}
            <div className="form-group">
              <label htmlFor="monthlyIncome">
                Monthly Income (₹)
              </label>

              <input
                id="monthlyIncome"
                type="number"
                name="monthlyIncome"
                placeholder="Enter monthly income"
                min="1"
                required
                value={formData.monthlyIncome}
                onChange={handleChange}
              />
            </div>

            {/* EMPLOYMENT TYPE */}
            <div className="form-group">
              <label htmlFor="employmentType">
                Employment Type
              </label>

              <select
                id="employmentType"
                name="employmentType"
                value={formData.employmentType}
                onChange={handleChange}
              >
                <option value="Salaried">Salaried</option>
                <option value="Self Employed">
                  Self Employed
                </option>
                <option value="Business Owner">
                  Business Owner
                </option>
                <option value="Student">Student</option>
                <option value="Other">Other</option>
              </select>
            </div>

            {/* PURPOSE */}
            <div className="form-group">
              <label htmlFor="purpose">Purpose</label>

              <input
                id="purpose"
                type="text"
                name="purpose"
                placeholder="Why do you need this loan?"
                value={formData.purpose}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* ADDRESS */}
          <div className="section-title">
            <FaMoneyBillWave />
            <h2>Address</h2>
          </div>

          <div className="form-group full-width">
            <label htmlFor="address">Current Address</label>

            <textarea
              id="address"
              name="address"
              placeholder="Enter your complete address"
              value={formData.address}
              onChange={handleChange}
              rows="4"
              required
            />
          </div>

          {/* SUBMIT BUTTON */}
          <button
            className="submit-loan-btn"
            type="submit"
            disabled={loading}
          >
            {loading
              ? "Submitting..."
              : "Submit Loan Application"}
          </button>
        </form>
      </main>
    </div>
  );
}

export default LoanApplication;

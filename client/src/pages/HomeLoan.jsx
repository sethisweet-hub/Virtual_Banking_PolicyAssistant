import { Link, useNavigate } from "react-router-dom";

import {
  FaHome,
  FaRobot,
  FaArrowRight,
  FaRupeeSign,
  FaPercent,
  FaCalendarAlt,
  FaShieldAlt,
  FaCheckCircle,
  FaUserCheck,
  FaMoneyBillWave,
  FaFileAlt,
  FaInfoCircle
} from "react-icons/fa";

import Sidebar from "../components/Sidebar";
import "../styles/LoanPages.css";

function HomeLoan() {
  const navigate = useNavigate();

  return (
    <div className="loan-page">

      {/* =========================
          SIDEBAR
      ========================= */}
      <Sidebar />


      {/* =========================
          MAIN CONTENT
      ========================= */}
      <main className="loan-main">

        {/* =========================
            BACK TO DASHBOARD
        ========================= */}
        <Link to="/dashboard" className="loan-back">
          <FaArrowRight
            style={{ transform: "rotate(180deg)" }}
          />
          Back to Dashboard
        </Link>


        {/* =========================
            HERO
        ========================= */}
        <section className="loan-hero">

          <div className="loan-hero-content">

            {/* Icon */}
            <div className="loan-hero-icon">
              <FaHome />
            </div>

            {/* Label */}
            <p className="loan-label">
              Banking Service
            </p>

            {/* Title */}
            <h1>
              Home Loan
            </h1>

            {/* Description */}
            <p className="loan-hero-description">
              Explore home loan eligibility, requirements,
              documents and repayment information with
              assistance from our AI banking assistant.
            </p>


            {/* Buttons */}
            <div className="loan-actions">

              <button
                className="loan-primary-btn"
                onClick={() => navigate("/chat")}
              >
                <FaRobot />
                Ask AI About Home Loan
                <FaArrowRight />
              </button>

              <a
                href="#home-loan-details"
                className="loan-secondary-btn"
              >
                Explore Details
              </a>

            </div>

          </div>


          {/* =========================
              HERO VISUAL
          ========================= */}
          <div className="loan-hero-visual">

            <div className="loan-circle one"></div>
            <div className="loan-circle two"></div>
            <div className="loan-circle three"></div>

            <div className="loan-visual-icon">
              <FaHome />
            </div>

          </div>


          {/* Floating Card */}
          <div className="loan-floating-card">

            <FaCheckCircle />

            <div>
              <strong>
                Easy Eligibility
              </strong>

              <span>
                Check your profile
              </span>
            </div>

          </div>

        </section>


        {/* =========================
            FEATURES
        ========================= */}
        <section className="loan-features">

          {/* Loan Purpose */}
          <div className="loan-feature-card">

            <div className="loan-feature-icon">
              <FaRupeeSign />
            </div>

            <div className="loan-feature-content">

              <span>
                Loan Purpose
              </span>

              <strong>
                Home Purchase
              </strong>

            </div>

          </div>


          {/* Interest */}
          <div className="loan-feature-card">

            <div className="loan-feature-icon">
              <FaPercent />
            </div>

            <div className="loan-feature-content">

              <span>
                Interest Information
              </span>

              <strong>
                Policy Based
              </strong>

            </div>

          </div>


          {/* Repayment */}
          <div className="loan-feature-card">

            <div className="loan-feature-icon">
              <FaCalendarAlt />
            </div>

            <div className="loan-feature-content">

              <span>
                Repayment
              </span>

              <strong>
                Flexible Tenure
              </strong>

            </div>

          </div>


          {/* Security */}
          <div className="loan-feature-card">

            <div className="loan-feature-icon">
              <FaShieldAlt />
            </div>

            <div className="loan-feature-content">

              <span>
                Information
              </span>

              <strong>
                Secure &amp; Protected
              </strong>

            </div>

          </div>

        </section>


        {/* =========================
            ELIGIBILITY
        ========================= */}
        <section
          className="loan-info-section"
          id="home-loan-details"
        >

          <div className="loan-section-header">

            <div className="loan-section-icon">
              <FaCheckCircle />
            </div>

            <div>

              <small>
                Eligibility
              </small>

              <h2>
                Home Loan Eligibility
              </h2>

              <p>
                General factors that may be considered
                while evaluating a home loan application.
              </p>

            </div>

          </div>


          <div className="loan-info-grid">

            {/* Age */}
            <div className="loan-info-box">

              <div className="loan-info-box-header">

                <FaUserCheck />

                <h3>
                  Age Criteria
                </h3>

              </div>

              <p>
                Applicant should satisfy the bank's
                applicable age requirements.
              </p>

            </div>


            {/* Income */}
            <div className="loan-info-box">

              <div className="loan-info-box-header">

                <FaMoneyBillWave />

                <h3>
                  Income
                </h3>

              </div>

              <p>
                Stable income may be considered while
                evaluating repayment capacity.
              </p>

            </div>


            {/* Documents */}
            <div className="loan-info-box">

              <div className="loan-info-box-header">

                <FaFileAlt />

                <h3>
                  Documents
                </h3>

              </div>

              <p>
                Identity, address and income-related
                documents may be required.
              </p>

            </div>


            {/* Credit */}
            <div className="loan-info-box">

              <div className="loan-info-box-header">

                <FaCheckCircle />

                <h3>
                  Credit Profile
                </h3>

              </div>

              <p>
                Credit history and repayment behaviour
                may be considered by the bank.
              </p>

            </div>

          </div>

        </section>


        {/* =========================
            DOCUMENTS + REQUIREMENTS
        ========================= */}
        <section className="loan-list-section">

          {/* Documents */}
          <div className="loan-list-card">

            <h2>
              Commonly Required Documents
            </h2>

            <ul>

              <li>
                Identity proof
              </li>

              <li>
                Address proof
              </li>

              <li>
                Income proof
              </li>

              <li>
                Bank account details
              </li>

              <li>
                Property-related documents
              </li>

            </ul>

          </div>


          {/* Requirements */}
          <div className="loan-list-card">

            <h2>
              Home Loan Requirements
            </h2>

            <ul>

              <li>
                Applicant must meet applicable eligibility criteria
              </li>

              <li>
                Stable source of income
              </li>

              <li>
                Required KYC documents
              </li>

              <li>
                Suitable credit profile
              </li>

              <li>
                Property-related documentation
              </li>

            </ul>

          </div>

        </section>


        {/* =========================
            AI ASSISTANT NOTICE
        ========================= */}
        <section className="loan-disclaimer">

          <FaInfoCircle />

          <p>
            Home loan eligibility, interest rates, documentation
            and approval requirements may vary according to the
            applicable banking policy. Ask the AI Banking
            Assistant for policy-based information.
          </p>

        </section>


        {/* =========================
            ASK AI
        ========================= */}
        <section className="loan-info-section">

          <div className="loan-section-header">

            <div className="loan-section-icon">
              <FaRobot />
            </div>

            <div>

              <small>
                AI Assistance
              </small>

              <h2>
                Have questions about Home Loans?
              </h2>

              <p>
                Ask our AI Banking Assistant about
                eligibility, documents, repayment or
                banking policies.
              </p>

            </div>

          </div>


          <button
            className="loan-primary-btn"
            onClick={() => navigate("/chat")}
          >
            <FaRobot />
            Ask AI
            <FaArrowRight />
          </button>

        </section>


        {/* =========================
            FOOTER
        ========================= */}
        <div
          style={{
            textAlign: "center",
            padding: "28px 0 0",
            color: "#8995a8",
            fontSize: "12px"
          }}
        >
          Virtual Banking Policy Assistant
          {" "}•{" "}
          Secure
          {" "}•{" "}
          Smart
          {" "}•{" "}
          AI Powered
        </div>

      </main>

    </div>
  );
}

export default HomeLoan;
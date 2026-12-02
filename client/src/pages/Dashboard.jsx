import Sidebar from "../components/Sidebar";

import {
  FaUser,
  FaUniversity,
  FaCreditCard,
  FaMoneyCheckAlt,
  FaHome,
  FaGraduationCap,
  FaChartLine,
  FaRobot,
  FaExchangeAlt,
  FaHistory,
  FaBell,
  FaShieldAlt,
  FaArrowRight,
  FaPhoneAlt
} from "react-icons/fa";

import "../styles/Dashboard.css";

function Dashboard() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div className="dashboard">

      {/* =========================
          SIDEBAR
      ========================= */}
      <Sidebar />

      {/* =========================
          MAIN CONTENT
      ========================= */}
      <div className="dashboard-content">

        {/* =========================
            HEADER
        ========================= */}
        <div className="dashboard-header">

          <div>
            <h1>
              Welcome, {user?.name || "Customer"} 👋
            </h1>

            <p>
              Your personalized banking dashboard
            </p>
          </div>

          <div className="header-actions">

            <button className="notification-btn">
              <FaBell />
              <span>2</span>
            </button>

            <div className="profile-mini">

              <FaUser />

              <div>
                <strong>
                  {user?.name || "Customer"}
                </strong>

                <small>
                  {user?.customerId || "Customer"}
                </small>
              </div>

            </div>

          </div>

        </div>


        {/* =========================
            ACCOUNT SUMMARY
        ========================= */}
        <section className="account-section">

          <div className="section-title">

            <div>
              <h2>My Banking Overview</h2>

              <p>
                Your account and financial information
              </p>
            </div>

          </div>


          <div className="account-grid">

            {/* Account */}
            <div className="account-card">

              <div className="card-icon">
                <FaUniversity />
              </div>

              <div>

                <span>Bank Account</span>

                <h3>
                  {user?.bankAccountNumber
                    ? `XXXX XXXX ${String(
                        user.bankAccountNumber
                      ).slice(-4)}`
                    : "Not Available"}
                </h3>

                <small>
                  Indian National Bank
                </small>

              </div>

            </div>


            {/* Customer ID */}
            <div className="account-card">

              <div className="card-icon">
                <FaUser />
              </div>

              <div>

                <span>Customer ID</span>

                <h3>
                  {user?.customerId || "Not Available"}
                </h3>

                <small>
                  Verified Customer
                </small>

              </div>

            </div>


            {/* Account Status */}
            <div className="account-card">

              <div className="card-icon">
                <FaShieldAlt />
              </div>

              <div>

                <span>Account Status</span>

                <h3 className="status-active">
                  Active
                </h3>

                <small>
                  Banking services available
                </small>

              </div>

            </div>

          </div>

        </section>


        {/* =========================
            AI ASSISTANT
        ========================= */}
        <section className="ai-banner">

          <div className="ai-icon">
            <FaRobot />
          </div>

          <div className="ai-content">

            <h2>
              AI Banking Assistant
            </h2>

            <p>
              Ask questions about banking policies,
              loans, KYC, accounts and financial services.
            </p>

            <div className="ai-examples">

              <span>
                Which loan is suitable for me?
              </span>

              <span>
                What are KYC requirements?
              </span>

              <span>
                What documents are required?
              </span>

            </div>

          </div>

          <button
            className="ai-button"
            onClick={() => {
              window.location.href = "/chat";
            }}
          >
            Ask AI
            <FaArrowRight />
          </button>

        </section>


        {/* =========================
            BANKING SERVICES
        ========================= */}
        <section className="services-section">

          <div className="section-title">

            <div>
              <h2>Banking Services</h2>

              <p>
                Explore services available to you
              </p>
            </div>

          </div>


          <div className="services-grid">

            {/* =========================
                PERSONAL LOAN
            ========================= */}
            <div className="service-card">

              <div className="service-icon">
                <FaMoneyCheckAlt />
              </div>

              <h3>
                Personal Loan
              </h3>

              <p>
                Check your eligibility for personal
                loans based on your profile.
              </p>

              <button
                onClick={() => {
                  window.location.href =
                    "/loan-eligibility";
                }}
              >
                Check Eligibility
                <FaArrowRight />
              </button>

            </div>


            {/* =========================
                HOME LOAN
            ========================= */}
            <div className="service-card">

              <div className="service-icon">
                <FaHome />
              </div>

              <h3>
                Home Loan
              </h3>

              <p>
                Explore home loan requirements,
                eligibility and documents.
              </p>

              <button
                onClick={() => {
                  window.location.href =
                    "/home-loan";
                }}
              >
                Explore
                <FaArrowRight />
              </button>

            </div>


            {/* =========================
                EDUCATION LOAN
            ========================= */}
            <div className="service-card">

              <div className="service-icon">
                <FaGraduationCap />
              </div>

              <h3>
                Education Loan
              </h3>

              <p>
                Find education loan policies and
                eligibility requirements.
              </p>

              <button
                onClick={() => {
                  window.location.href =
                    "/education-loan";
                }}
              >
                Explore
                <FaArrowRight />
              </button>

            </div>


            {/* =========================
                FINANCIAL PLANNING
            ========================= */}
            <div className="service-card">

              <div className="service-icon">
                <FaChartLine />
              </div>

              <h3>
                Financial Planning
              </h3>

              <p>
                Understand financial products and
                banking policies.
              </p>

              <button
                onClick={() => {
                  window.location.href =
                    "/financial-planning";
                }}
              >
                View Details
                <FaArrowRight />
              </button>

            </div>

          </div>

        </section>


        {/* =========================
            QUICK ACTIONS
        ========================= */}
        <section className="quick-section">

          <div className="section-title">

            <div>
              <h2>
                Quick Actions
              </h2>

              <p>
                Frequently used banking features
              </p>
            </div>

          </div>


          <div className="quick-grid">

            {/* My Profile */}
            <button
              className="quick-card"
              onClick={() => {
                window.location.href =
                  "/profile";
              }}
            >
              <FaUser />

              <span>
                My Profile
              </span>

            </button>


            {/* Ask AI */}
            <button
              className="quick-card"
              onClick={() => {
                window.location.href =
                  "/chat";
              }}
            >
              <FaRobot />

              <span>
                Ask AI
              </span>

            </button>


            {/* Transactions */}
            <button
              className="quick-card"
            >
              <FaExchangeAlt />

              <span>
                Transactions
              </span>

            </button>


            {/* Chat History */}
            <button
              className="quick-card"
            >
              <FaHistory />

              <span>
                Chat History
              </span>

            </button>


            {/* My Account */}
            <button
              className="quick-card"
            >
              <FaCreditCard />

              <span>
                My Account
              </span>

            </button>


            {/* Contact Bank */}
            <button
              className="quick-card"
              onClick={() => {
                window.location.href =
                  "/contact";
              }}
            >
              <FaPhoneAlt />

              <span>
                Contact Bank
              </span>

            </button>

          </div>

        </section>


        {/* =========================
            RECENT ACTIVITY
        ========================= */}
        <section className="activity-section">

          <div className="section-title">

            <div>

              <h2>
                Recent Activity
              </h2>

              <p>
                Your latest banking assistant activity
              </p>

            </div>

          </div>


          <div className="activity-card">

            <div className="activity-item">

              <div className="activity-icon">
                <FaRobot />
              </div>

              <div>

                <strong>
                  AI Assistant
                </strong>

                <p>
                  Asked about KYC requirements
                </p>

              </div>

              <span>
                Today
              </span>

            </div>


            <div className="activity-item">

              <div className="activity-icon">
                <FaMoneyCheckAlt />
              </div>

              <div>

                <strong>
                  Loan Policy
                </strong>

                <p>
                  Viewed personal loan information
                </p>

              </div>

              <span>
                Yesterday
              </span>

            </div>

          </div>

        </section>


        {/* =========================
            SECURITY NOTICE
        ========================= */}
        <div className="security-notice">

          <FaShieldAlt />

          <div>

            <strong>
              Your information is protected
            </strong>

            <p>
              Your banking information is securely
              stored and can only be accessed by
              authorized users.
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;
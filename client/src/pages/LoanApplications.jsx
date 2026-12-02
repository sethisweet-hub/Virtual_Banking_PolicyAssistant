
import { useEffect, useState } from "react";
import {
  FaPlus,
  FaEye,
  FaClock,
  FaCheckCircle,
  FaTimesCircle,
  FaSearch,
} from "react-icons/fa";

import { useNavigate } from "react-router-dom";

import Sidebar from "../components/Sidebar";
import "../styles/LoanApplications.css";

function LoanApplications() {
  const navigate = useNavigate();

  const [user] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("user")) || {};
    } catch (error) {
      console.error("Unable to read user details:", error);
      return {};
    }
  });

  const [applications, setApplications] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  // FETCH LOAN APPLICATIONS
  const fetchApplications = async () => {
    try {
      setLoading(true);
      setErrorMessage("");

      const userId = user._id || user.id;

      if (!userId) {
        setApplications([]);
        setErrorMessage(
          "Please log in to view your applications."
        );
        return;
      }

      const response = await fetch(
        `http://localhost:5000/api/loans/user/${userId}`
      );

      const data = await response.json();

      console.log("Applications API response:", data);

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to fetch loan applications."
        );
      }

      // Backend returns { success: true, applications: [...] }
      const applicationList = Array.isArray(data.applications)
        ? data.applications
        : Array.isArray(data)
          ? data
          : [];

      setApplications(applicationList);
    } catch (error) {
      console.error("Fetch applications error:", error);
      setApplications([]);
      setErrorMessage(
        error.message || "Unable to load loan applications."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
    // Fetch applications when this page opens.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // STATUS ICON
  const getStatusIcon = (status) => {
    if (status === "Approved") {
      return <FaCheckCircle />;
    }

    if (status === "Rejected") {
      return <FaTimesCircle />;
    }

    return <FaClock />;
  };

  // SEARCH APPLICATIONS BY LOAN TYPE
  const filteredApplications = applications.filter(
    (application) =>
      (application.loanType || "")
        .toLowerCase()
        .includes(search.toLowerCase())
  );

  return (
    <div className="loan-applications-page">
      <Sidebar />

      <main className="loan-applications-content">
        {/* PAGE HEADER */}
        <div className="applications-header">
          <div>
            <h1>My Loan Applications</h1>
            <p>
              Track your submitted loan applications.
            </p>
          </div>

          <button
            type="button"
            className="new-loan-btn"
            onClick={() => navigate("/loan-application")}
          >
            <FaPlus />
            Apply for Loan
          </button>
        </div>

        {/* SEARCH */}
        <div className="application-search">
          <FaSearch />

          <input
            type="text"
            placeholder="Search by loan type..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* LOADING */}
        {loading ? (
          <div className="empty-applications">
            <h3>Loading applications...</h3>
          </div>
        ) : errorMessage ? (
          /* ERROR */
          <div className="empty-applications">
            <h3>Unable to load applications</h3>
            <p>{errorMessage}</p>

            <button
              type="button"
              onClick={fetchApplications}
            >
              Try Again
            </button>
          </div>
        ) : filteredApplications.length === 0 ? (
          /* NO APPLICATIONS */
          <div className="empty-applications">
            <h3>No loan applications found</h3>

            <p>
              You have not submitted any loan applications yet.
            </p>

            <button
              type="button"
              onClick={() => navigate("/loan-application")}
            >
              Apply for a Loan
            </button>
          </div>
        ) : (
          /* APPLICATION CARDS */
          <div className="applications-grid">
            {filteredApplications.map((application) => {
              const status = application.status || "Pending";

              return (
                <div
                  className="application-card"
                  key={application._id}
                >
                  {/* CARD HEADER */}
                  <div className="application-card-header">
                    <div>
                      <h3>{application.loanType}</h3>

                      <span>
                        Applied on{" "}
                        {application.createdAt
                          ? new Date(
                              application.createdAt
                            ).toLocaleDateString()
                          : "Date unavailable"}
                      </span>
                    </div>

                    <div
                      className={`status-badge ${status
                        .toLowerCase()
                        .replace(/\s+/g, "-")}`}
                    >
                      {getStatusIcon(status)}
                      {status}
                    </div>
                  </div>

                  {/* APPLICATION INFORMATION */}
                  <div className="application-info">
                    <div>
                      <span>Loan Amount</span>
                      <strong>
                        ₹
                        {Number(
                          application.loanAmount || 0
                        ).toLocaleString("en-IN")}
                      </strong>
                    </div>

                    <div>
                      <span>Tenure</span>
                      <strong>
                        {application.tenure} Years
                      </strong>
                    </div>

                    <div>
                      <span>Monthly Income</span>
                      <strong>
                        ₹
                        {Number(
                          application.monthlyIncome || 0
                        ).toLocaleString("en-IN")}
                      </strong>
                    </div>
                  </div>

                  {/* ADMIN REMARK */}
                  {application.adminRemark && (
                    <div className="admin-remark">
                      <strong>Admin Remark:</strong>
                      <p>{application.adminRemark}</p>
                    </div>
                  )}

                  {/* REJECTION REASON */}
                  {application.rejectionReason && (
                    <div className="rejection-message">
                      <strong>Reason:</strong>
                      <p>{application.rejectionReason}</p>
                    </div>
                  )}

                  {/* VIEW DETAILS */}
                  <button
                    type="button"
                    className="view-application-btn"
                    onClick={() =>
                      navigate(
                        `/loan-application/${application._id}`
                      )
                    }
                  >
                    <FaEye />
                    View Details
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}

export default LoanApplications;

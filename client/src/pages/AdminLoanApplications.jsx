import { useEffect, useState } from "react";
import {
  FaSearch,
  FaEye,
  FaSync,
  FaCheckCircle,
  FaTimesCircle,
  FaClock,
  FaFileAlt,
  FaTimes,
} from "react-icons/fa";

import AdminSidebar from "../components/AdminSidebar";
import "../styles/AdminLoanApplications.css";

function AdminLoanApplications() {
  const [applications, setApplications] = useState([]);
  const [selectedApplication, setSelectedApplication] =
    useState(null);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  const [adminRemark, setAdminRemark] = useState("");
  const [rejectionReason, setRejectionReason] =
    useState("");

  // ==========================================
  // FETCH ALL LOAN APPLICATIONS
  // ==========================================

  const fetchApplications = async () => {
    try {
      setLoading(true);

      const response = await fetch(
        "http://localhost:5000/api/loans"
      );

      const data = await response.json();

      console.log("Loan Applications API Response:", data);

      if (response.ok) {
        /*
          Backend may return either:

          1. An array:
             [ ...applications ]

          OR

          2. An object:
             { applications: [ ...applications ] }

          OR

          3. An object:
             { data: [ ...applications ] }

          Always store an array in applications state.
        */

        setApplications(
          Array.isArray(data)
            ? data
            : Array.isArray(data.applications)
            ? data.applications
            : Array.isArray(data.data)
            ? data.data
            : []
        );
      } else {
        console.error(
          "Failed to fetch applications:",
          data.message || data
        );

        setApplications([]);
      }
    } catch (error) {
      console.error(
        "Fetch loan applications error:",
        error
      );

      setApplications([]);
    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // LOAD APPLICATIONS
  // ==========================================

  useEffect(() => {
    fetchApplications();
  }, []);

  // ==========================================
  // STATUS ICON
  // ==========================================

  const getStatusIcon = (status) => {
    if (status === "Approved") {
      return <FaCheckCircle />;
    }

    if (status === "Rejected") {
      return <FaTimesCircle />;
    }

    if (status === "Under Review") {
      return <FaEye />;
    }

    return <FaClock />;
  };

  // ==========================================
  // SEARCH + STATUS FILTER
  // ==========================================

  const filteredApplications =
    applications.filter((application) => {
      const matchesSearch =
        application.applicantName
          ?.toLowerCase()
          .includes(search.toLowerCase()) ||
        application.loanType
          ?.toLowerCase()
          .includes(search.toLowerCase()) ||
        application.email
          ?.toLowerCase()
          .includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "All" ||
        application.status === statusFilter;

      return matchesSearch && matchesStatus;
    });

  // ==========================================
  // OPEN APPLICATION
  // ==========================================

  const openApplication = (application) => {
    setSelectedApplication(application);

    setAdminRemark(
      application.adminRemark || ""
    );

    setRejectionReason(
      application.rejectionReason || ""
    );
  };

  // ==========================================
  // UPDATE APPLICATION STATUS
  // ==========================================

  const updateStatus = async (status) => {
    if (!selectedApplication) return;

    if (
      status === "Rejected" &&
      !rejectionReason.trim()
    ) {
      alert(
        "Please enter a rejection reason."
      );

      return;
    }

    try {
      setUpdating(true);

      const response = await fetch(
        `http://localhost:5000/api/loans/${selectedApplication._id}`,
        {
          method: "PUT",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            status,
            adminRemark,
            rejectionReason:
              status === "Rejected"
                ? rejectionReason
                : "",
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ||
            "Failed to update application."
        );
      }

      alert(
        "Application status updated successfully."
      );

      setSelectedApplication(
        data.application
      );

      fetchApplications();
    } catch (error) {
      console.error(error);

      alert(
        error.message ||
          "Failed to update application."
      );
    } finally {
      setUpdating(false);
    }
  };

  // ==========================================
  // UI
  // ==========================================

  return (
    <div className="admin-loan-page">

      {/* ======================================
          ADMIN SIDEBAR
      ====================================== */}

      <AdminSidebar />

      {/* ======================================
          MAIN CONTENT
      ====================================== */}

      <main className="admin-loan-content">

        {/* ====================================
            HEADER
        ==================================== */}

        <div className="admin-loan-header">

          <div>
            <h1>Loan Applications</h1>

            <p>
              Review and manage customer loan
              applications.
            </p>
          </div>

          <button
            className="refresh-btn"
            onClick={fetchApplications}
          >
            <FaSync />
            Refresh
          </button>

        </div>

        {/* ====================================
            STATISTICS
        ==================================== */}

        <div className="loan-stats">

          {/* TOTAL */}

          <div className="loan-stat-card">

            <span>
              Total Applications
            </span>

            <strong>
              {applications.length}
            </strong>

          </div>

          {/* PENDING */}

          <div className="loan-stat-card pending-stat">

            <span>
              Pending
            </span>

            <strong>
              {
                applications.filter(
                  (item) =>
                    item.status === "Pending"
                ).length
              }
            </strong>

          </div>

          {/* UNDER REVIEW */}

          <div className="loan-stat-card review-stat">

            <span>
              Under Review
            </span>

            <strong>
              {
                applications.filter(
                  (item) =>
                    item.status ===
                    "Under Review"
                ).length
              }
            </strong>

          </div>

          {/* APPROVED */}

          <div className="loan-stat-card approved-stat">

            <span>
              Approved
            </span>

            <strong>
              {
                applications.filter(
                  (item) =>
                    item.status ===
                    "Approved"
                ).length
              }
            </strong>

          </div>

          {/* REJECTED */}

          <div className="loan-stat-card rejected-stat">

            <span>
              Rejected
            </span>

            <strong>
              {
                applications.filter(
                  (item) =>
                    item.status ===
                    "Rejected"
                ).length
              }
            </strong>

          </div>

        </div>

        {/* ====================================
            SEARCH + FILTER
        ==================================== */}

        <div className="loan-controls">

          <div className="loan-search">

            <FaSearch />

            <input
              type="text"
              placeholder="Search applicant, email or loan type..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
            />

          </div>

          <select
            value={statusFilter}
            onChange={(e) =>
              setStatusFilter(e.target.value)
            }
          >
            <option value="All">
              All Status
            </option>

            <option value="Pending">
              Pending
            </option>

            <option value="Under Review">
              Under Review
            </option>

            <option value="Approved">
              Approved
            </option>

            <option value="Rejected">
              Rejected
            </option>

          </select>

        </div>

        {/* ====================================
            APPLICATION TABLE
        ==================================== */}

        <div className="loan-table-container">

          {loading ? (

            <div className="table-message">
              Loading applications...
            </div>

          ) : filteredApplications.length ===
            0 ? (

            <div className="table-message">
              No loan applications found.
            </div>

          ) : (

            <table className="loan-table">

              <thead>

                <tr>

                  <th>
                    Applicant
                  </th>

                  <th>
                    Loan Type
                  </th>

                  <th>
                    Amount
                  </th>

                  <th>
                    Tenure
                  </th>

                  <th>
                    Applied On
                  </th>

                  <th>
                    Status
                  </th>

                  <th>
                    Action
                  </th>

                </tr>

              </thead>

              <tbody>

                {filteredApplications.map(
                  (application) => (

                    <tr
                      key={application._id}
                    >

                      {/* APPLICANT */}

                      <td>

                        <div className="applicant-cell">

                          <strong>
                            {
                              application.applicantName
                            }
                          </strong>

                          <span>
                            {application.email}
                          </span>

                        </div>

                      </td>

                      {/* LOAN TYPE */}

                      <td>
                        {application.loanType}
                      </td>

                      {/* AMOUNT */}

                      <td>
                        ₹
                        {Number(
                          application.loanAmount
                        ).toLocaleString(
                          "en-IN"
                        )}
                      </td>

                      {/* TENURE */}

                      <td>
                        {application.tenure} Years
                      </td>

                      {/* DATE */}

                      <td>

                        {application.createdAt
                          ? new Date(
                              application.createdAt
                            ).toLocaleDateString()
                          : "N/A"}

                      </td>

                      {/* STATUS */}

                      <td>

                        <span
                          className={`admin-status ${
                            application.status
                              ?.toLowerCase()
                              .replace(
                                " ",
                                "-"
                              )
                          }`}
                        >

                          {getStatusIcon(
                            application.status
                          )}

                          {application.status}

                        </span>

                      </td>

                      {/* ACTION */}

                      <td>

                        <button
                          className="view-btn"
                          onClick={() =>
                            openApplication(
                              application
                            )
                          }
                        >

                          <FaEye />

                          View

                        </button>

                      </td>

                    </tr>

                  )
                )}

              </tbody>

            </table>

          )}

        </div>

      </main>

      {/* ======================================
          APPLICATION DETAILS MODAL
      ====================================== */}

      {selectedApplication && (

        <div className="loan-modal-overlay">

          <div className="loan-modal">

            {/* MODAL HEADER */}

            <div className="modal-header">

              <div>

                <h2>
                  Loan Application Details
                </h2>

                <p>
                  Application ID:{" "}
                  {selectedApplication._id}
                </p>

              </div>

              <button
                className="close-modal"
                onClick={() =>
                  setSelectedApplication(
                    null
                  )
                }
              >

                <FaTimes />

              </button>

            </div>

            {/* MODAL BODY */}

            <div className="modal-body">

              {/* =================================
                  APPLICANT DETAILS
              ================================= */}

              <section className="detail-section">

                <h3>
                  Applicant Details
                </h3>

                <div className="details-grid">

                  <div>

                    <span>
                      Name
                    </span>

                    <strong>
                      {
                        selectedApplication.applicantName
                      }
                    </strong>

                  </div>

                  <div>

                    <span>
                      Email
                    </span>

                    <strong>
                      {
                        selectedApplication.email
                      }
                    </strong>

                  </div>

                  <div>

                    <span>
                      Mobile
                    </span>

                    <strong>
                      {
                        selectedApplication.mobile
                      }
                    </strong>

                  </div>

                  <div>

                    <span>
                      Customer ID
                    </span>

                    <strong>
                      {
                        selectedApplication.customerId ||
                        "N/A"
                      }
                    </strong>

                  </div>

                </div>

              </section>

              {/* =================================
                  LOAN DETAILS
              ================================= */}

              <section className="detail-section">

                <h3>
                  Loan Details
                </h3>

                <div className="details-grid">

                  <div>

                    <span>
                      Loan Type
                    </span>

                    <strong>
                      {
                        selectedApplication.loanType
                      }
                    </strong>

                  </div>

                  <div>

                    <span>
                      Loan Amount
                    </span>

                    <strong>
                      ₹
                      {Number(
                        selectedApplication.loanAmount
                      ).toLocaleString(
                        "en-IN"
                      )}
                    </strong>

                  </div>

                  <div>

                    <span>
                      Tenure
                    </span>

                    <strong>
                      {
                        selectedApplication.tenure
                      }{" "}
                      Years
                    </strong>

                  </div>

                  <div>

                    <span>
                      Monthly Income
                    </span>

                    <strong>
                      ₹
                      {Number(
                        selectedApplication.monthlyIncome
                      ).toLocaleString(
                        "en-IN"
                      )}
                    </strong>

                  </div>

                  <div>

                    <span>
                      Employment
                    </span>

                    <strong>
                      {
                        selectedApplication.employmentType
                      }
                    </strong>

                  </div>

                  <div>

                    <span>
                      Purpose
                    </span>

                    <strong>
                      {
                        selectedApplication.purpose ||
                        "Not provided"
                      }
                    </strong>

                  </div>

                </div>

              </section>

              {/* =================================
                  ADDRESS
              ================================= */}

              <section className="detail-section">

                <h3>
                  Address
                </h3>

                <p className="address-text">
                  {
                    selectedApplication.address ||
                    "Not provided"
                  }
                </p>

              </section>

              {/* =================================
                  DOCUMENTS
              ================================= */}

              <section className="detail-section">

                <h3>

                  <FaFileAlt />

                  Documents

                </h3>

                <div className="documents-admin-list">

                  {selectedApplication.documents &&
                  selectedApplication.documents.length >
                    0 ? (

                    selectedApplication.documents.map(
                      (document, index) => (

                        <div
                          className="admin-document"
                          key={index}
                        >

                          <FaFileAlt />

                          <span>
                            {document.name}
                          </span>

                          <span
                            className={
                              document.submitted
                                ? "document-submitted"
                                : "document-pending"
                            }
                          >

                            {document.submitted
                              ? "Submitted"
                              : "Pending"}

                          </span>

                        </div>

                      )
                    )

                  ) : (

                    <p>
                      No documents listed.
                    </p>

                  )}

                </div>

              </section>

              {/* =================================
                  ADMIN REVIEW
              ================================= */}

              <section className="detail-section">

                <h3>
                  Admin Review
                </h3>

                <label>
                  Admin Remark
                </label>

                <textarea
                  value={adminRemark}
                  onChange={(e) =>
                    setAdminRemark(
                      e.target.value
                    )
                  }
                  placeholder="Enter review remark..."
                  rows="3"
                />

                <label>
                  Rejection Reason
                </label>

                <textarea
                  value={rejectionReason}
                  onChange={(e) =>
                    setRejectionReason(
                      e.target.value
                    )
                  }
                  placeholder="Required if application is rejected..."
                  rows="3"
                />

              </section>

              {/* =================================
                  STATUS ACTIONS
              ================================= */}

              <section className="status-actions">

                <h3>
                  Update Application Status
                </h3>

                <div className="status-buttons">

                  {/* UNDER REVIEW */}

                  <button
                    className="review-btn"
                    disabled={updating}
                    onClick={() =>
                      updateStatus(
                        "Under Review"
                      )
                    }
                  >

                    <FaEye />

                    Under Review

                  </button>

                  {/* APPROVE */}

                  <button
                    className="approve-btn"
                    disabled={updating}
                    onClick={() =>
                      updateStatus(
                        "Approved"
                      )
                    }
                  >

                    <FaCheckCircle />

                    Approve

                  </button>

                  {/* REJECT */}

                  <button
                    className="reject-btn"
                    disabled={updating}
                    onClick={() =>
                      updateStatus(
                        "Rejected"
                      )
                    }
                  >

                    <FaTimesCircle />

                    Reject

                  </button>

                </div>

              </section>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}

export default AdminLoanApplications;
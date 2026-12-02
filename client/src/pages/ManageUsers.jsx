import { useEffect, useState } from "react";
import axios from "axios";

import {
  FaUserCheck,
  FaUserTimes,
  FaEye,
  FaBan,
  FaCheckCircle,
  FaTimesCircle,
  FaSync,
} from "react-icons/fa";

import AdminSidebar from "../components/AdminSidebar";
import "../styles/ManageUsers.css";

function ManageUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const [selectedUser, setSelectedUser] = useState(null);
  const [remarks, setRemarks] = useState("");

  // =====================================================
  // GET ALL CUSTOMERS
  // =====================================================
  const fetchUsers = async () => {
    try {
      setLoading(true);

      const response = await axios.get(
        "http://localhost:5000/api/users"
      );

      setUsers(response.data.users || []);
    } catch (error) {
      console.error("GET USERS ERROR:", error);

      alert(
        error.response?.data?.message ||
          "Unable to load customers."
      );
    } finally {
      setLoading(false);
    }
  };

  // =====================================================
  // LOAD USERS
  // =====================================================
  useEffect(() => {
    fetchUsers();
  }, []);

  // =====================================================
  // APPROVE CUSTOMER
  // =====================================================
  const approveCustomer = async (id) => {
    try {
      await axios.put(
        `http://localhost:5000/api/users/${id}/approve`,
        {
          remarks:
            remarks ||
            "Customer details verified by administrator.",
        }
      );

      alert("Customer approved successfully.");

      setSelectedUser(null);
      setRemarks("");

      await fetchUsers();
    } catch (error) {
      console.error("APPROVE ERROR:", error);

      alert(
        error.response?.data?.message ||
          "Unable to approve customer."
      );
    }
  };

  // =====================================================
  // REJECT CUSTOMER
  // =====================================================
  const rejectCustomer = async (id) => {
    if (!remarks.trim()) {
      alert(
        "Please enter a reason before rejecting the customer."
      );
      return;
    }

    try {
      await axios.put(
        `http://localhost:5000/api/users/${id}/reject`,
        {
          remarks,
        }
      );

      alert("Customer verification rejected.");

      setSelectedUser(null);
      setRemarks("");

      await fetchUsers();
    } catch (error) {
      console.error("REJECT ERROR:", error);

      alert(
        error.response?.data?.message ||
          "Unable to reject customer."
      );
    }
  };

  // =====================================================
  // ACTIVATE / DEACTIVATE CUSTOMER
  // =====================================================
  const toggleStatus = async (id) => {
    try {
      await axios.put(
        `http://localhost:5000/api/users/${id}/status`
      );

      await fetchUsers();
    } catch (error) {
      console.error("STATUS ERROR:", error);

      alert(
        error.response?.data?.message ||
          "Unable to change account status."
      );
    }
  };

  // =====================================================
  // STATISTICS
  // =====================================================
  const totalCustomers = users.length;

  const pendingCustomers = users.filter(
    (user) =>
      user.verificationStatus === "Pending"
  ).length;

  const approvedCustomers = users.filter(
    (user) =>
      user.verificationStatus === "Approved"
  ).length;

  const rejectedCustomers = users.filter(
    (user) =>
      user.verificationStatus === "Rejected"
  ).length;

  // =====================================================
  // LOADING SCREEN
  // =====================================================
  if (loading) {
    return (
      <div className="admin-layout">

        <AdminSidebar />

        <main className="manage-users-page">

          <div className="loading-box">
            <FaSync className="loading-icon" />

            <p>
              Loading customer records...
            </p>
          </div>

        </main>

      </div>
    );
  }

  // =====================================================
  // MAIN PAGE
  // =====================================================
  return (
    <div className="admin-layout">

      {/* ADMIN SIDEBAR */}
      <AdminSidebar />

      {/* MAIN CONTENT */}
      <main className="manage-users-page">

        {/* =================================================
            HEADER
        ================================================= */}
        <div className="page-header">

          <div>
            <h1>
              Customer Verification
            </h1>

            <p>
              Verify and manage bank customers before
              they can access the AI Banking Assistant.
            </p>
          </div>

          <button
            className="refresh-btn"
            onClick={fetchUsers}
          >
            <FaSync />
            <span>Refresh</span>
          </button>

        </div>

        {/* =================================================
            STATISTICS
        ================================================= */}
        <div className="customer-stats">

          {/* TOTAL */}
          <div className="stat-card">

            <div className="stat-icon">
              <FaUserCheck />
            </div>

            <div className="stat-content">
              <span>
                Total Customers
              </span>

              <strong>
                {totalCustomers}
              </strong>
            </div>

          </div>

          {/* PENDING */}
          <div className="stat-card pending">

            <div className="stat-icon">
              <FaEye />
            </div>

            <div className="stat-content">
              <span>
                Pending Verification
              </span>

              <strong>
                {pendingCustomers}
              </strong>
            </div>

          </div>

          {/* APPROVED */}
          <div className="stat-card approved">

            <div className="stat-icon">
              <FaCheckCircle />
            </div>

            <div className="stat-content">
              <span>
                Approved
              </span>

              <strong>
                {approvedCustomers}
              </strong>
            </div>

          </div>

          {/* REJECTED */}
          <div className="stat-card rejected">

            <div className="stat-icon">
              <FaTimesCircle />
            </div>

            <div className="stat-content">
              <span>
                Rejected
              </span>

              <strong>
                {rejectedCustomers}
              </strong>
            </div>

          </div>

        </div>

        {/* =================================================
            CUSTOMER TABLE
        ================================================= */}
        <div className="users-card">

          <div className="table-header">

            <div>
              <h2>
                Bank Customers
              </h2>

              <p>
                Review customer information and
                verification status.
              </p>
            </div>

          </div>

          {/* NO USERS */}
          {users.length === 0 ? (

            <div className="empty-state">

              <FaUserTimes />

              <h3>
                No customers found
              </h3>

              <p>
                Registered customers will appear here.
              </p>

            </div>

          ) : (

            <div className="table-container">

              <table>

                <thead>
                  <tr>
                    <th>Customer</th>
                    <th>Customer ID</th>
                    <th>Account Number</th>
                    <th>Mobile</th>
                    <th>Bank</th>
                    <th>Status</th>
                    <th>Account</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>

                  {users.map((user) => (

                    <tr key={user._id}>

                      {/* CUSTOMER */}
                      <td>

                        <div className="customer-info">

                          <div className="avatar">
                            {user.name
                              ?.charAt(0)
                              .toUpperCase()}
                          </div>

                          <div className="customer-name">

                            <strong>
                              {user.name || "—"}
                            </strong>

                            <small>
                              {user.email || "—"}
                            </small>

                          </div>

                        </div>

                      </td>

                      {/* CUSTOMER ID */}
                      <td>
                        {user.customerId || "—"}
                      </td>

                      {/* ACCOUNT NUMBER */}
                      <td>
                        {user.bankAccountNumber
                          ? `****${user.bankAccountNumber.slice(-4)}`
                          : "—"}
                      </td>

                      {/* MOBILE */}
                      <td>
                        {user.registeredMobile || "—"}
                      </td>

                      {/* BANK */}
                      <td>
                        {user.bankName || "Indian National Bank"}
                      </td>

                      {/* VERIFICATION STATUS */}
                      <td>

                        <span
                          className={`status-badge ${
                            user.verificationStatus
                              ? user.verificationStatus.toLowerCase()
                              : "pending"
                          }`}
                        >
                          {user.verificationStatus ||
                            "Pending"}
                        </span>

                      </td>

                      {/* ACCOUNT STATUS */}
                      <td>

                        <span
                          className={
                            user.isActive
                              ? "account-active"
                              : "account-inactive"
                          }
                        >
                          {user.isActive
                            ? "Active"
                            : "Inactive"}
                        </span>

                      </td>

                      {/* ACTIONS */}
                      <td>

                        <div className="action-buttons">

                          {/* VIEW */}
                          <button
                            className="view-btn"
                            title="View customer"
                            onClick={() => {
                              setSelectedUser(user);

                              setRemarks(
                                user.verificationRemarks ||
                                  ""
                              );
                            }}
                          >
                            <FaEye />
                          </button>

                          {/* APPROVE */}
                          {user.verificationStatus !==
                            "Approved" && (

                            <button
                              className="approve-btn"
                              title="Approve customer"
                              onClick={() =>
                                approveCustomer(
                                  user._id
                                )
                              }
                            >
                              <FaUserCheck />
                            </button>

                          )}

                          {/* REJECT */}
                          {user.verificationStatus !==
                            "Rejected" && (

                            <button
                              className="reject-btn"
                              title="Reject customer"
                              onClick={() => {
                                setSelectedUser(user);
                                setRemarks("");
                              }}
                            >
                              <FaUserTimes />
                            </button>

                          )}

                          {/* ACTIVATE / DEACTIVATE */}
                          <button
                            className="status-btn"
                            title={
                              user.isActive
                                ? "Deactivate"
                                : "Activate"
                            }
                            onClick={() =>
                              toggleStatus(
                                user._id
                              )
                            }
                          >
                            <FaBan />
                          </button>

                        </div>

                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

          )}

        </div>

      </main>

      {/* =================================================
          CUSTOMER DETAILS MODAL
      ================================================= */}
      {selectedUser && (

        <div
          className="modal-overlay"
          onClick={() =>
            setSelectedUser(null)
          }
        >

          <div
            className="customer-modal"
            onClick={(e) =>
              e.stopPropagation()
            }
          >

            {/* MODAL HEADER */}
            <div className="modal-header">

              <div>

                <h2>
                  Customer Verification
                </h2>

                <p>
                  Review customer details
                </p>

              </div>

              <button
                className="close-btn"
                onClick={() =>
                  setSelectedUser(null)
                }
              >
                ×
              </button>

            </div>

            {/* CUSTOMER DETAILS */}
            <div className="customer-details">

              <div className="detail-item">
                <label>
                  Full Name
                </label>

                <strong>
                  {selectedUser.name || "—"}
                </strong>
              </div>

              <div className="detail-item">
                <label>
                  Email
                </label>

                <strong>
                  {selectedUser.email || "—"}
                </strong>
              </div>

              <div className="detail-item">
                <label>
                  Customer ID
                </label>

                <strong>
                  {selectedUser.customerId ||
                    "Not provided"}
                </strong>
              </div>

              <div className="detail-item">
                <label>
                  Bank Account
                </label>

                <strong>
                  {selectedUser.bankAccountNumber
                    ? `****${selectedUser.bankAccountNumber.slice(-4)}`
                    : "—"}
                </strong>
              </div>

              <div className="detail-item">
                <label>
                  Bank
                </label>

                <strong>
                  {selectedUser.bankName ||
                    "Indian National Bank"}
                </strong>
              </div>

              <div className="detail-item">
                <label>
                  Registered Mobile
                </label>

                <strong>
                  {selectedUser.registeredMobile ||
                    "—"}
                </strong>
              </div>

              <div className="detail-item">
                <label>
                  Date of Birth
                </label>

                <strong>
                  {selectedUser.dateOfBirth
                    ? new Date(
                        selectedUser.dateOfBirth
                      ).toLocaleDateString()
                    : "—"}
                </strong>
              </div>

              <div className="detail-item">
                <label>
                  Verification Status
                </label>

                <span
                  className={`status-badge ${
                    selectedUser.verificationStatus
                      ?.toLowerCase() || "pending"
                  }`}
                >
                  {selectedUser.verificationStatus ||
                    "Pending"}
                </span>
              </div>

            </div>

            {/* REMARKS */}
            <div className="remarks-section">

              <label>
                Verification Remarks
              </label>

              <textarea
                value={remarks}
                onChange={(e) =>
                  setRemarks(e.target.value)
                }
                placeholder="Enter verification remarks..."
                rows="3"
              />

            </div>

            {/* MODAL ACTIONS */}
            <div className="modal-actions">

              <button
                className="approve-large-btn"
                onClick={() =>
                  approveCustomer(
                    selectedUser._id
                  )
                }
              >
                <FaCheckCircle />
                Approve Customer
              </button>

              <button
                className="reject-large-btn"
                onClick={() =>
                  rejectCustomer(
                    selectedUser._id
                  )
                }
              >
                <FaTimesCircle />
                Reject Customer
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}

export default ManageUsers;
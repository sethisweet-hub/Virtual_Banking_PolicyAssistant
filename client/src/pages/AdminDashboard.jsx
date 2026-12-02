import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  FaUsers,
  FaFileAlt,
  FaComments,
  FaCheckCircle,
  FaPlus,
  FaUserCog,
  FaChartLine,
  FaArrowRight,
  FaSyncAlt,
  FaExclamationTriangle,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import AdminSidebar from "../components/AdminSidebar";
import "../styles/AdminDashboard.css";

const API_URL = "http://localhost:5000/api";

const AdminDashboard = () => {
  const navigate = useNavigate();

  const [users, setUsers] = useState([]);
  const [policies, setPolicies] = useState([]);
  const [chats, setChats] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ============================
  // FETCH DASHBOARD DATA
  // ============================
  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("token");

      const config = {
        headers: token
          ? {
              Authorization: `Bearer ${token}`,
            }
          : {},
      };

      // Users
      let usersData = [];

      try {
        const usersResponse = await axios.get(
          `${API_URL}/users`,
          config
        );

        usersData =
          usersResponse.data?.users ||
          usersResponse.data?.data ||
          usersResponse.data ||
          [];

        if (!Array.isArray(usersData)) {
          usersData = [];
        }
      } catch (err) {
        console.log("Users API error:", err);
      }

      // Policies
      let policiesData = [];

      try {
        const policiesResponse = await axios.get(
          `${API_URL}/policies`,
          config
        );

        policiesData =
          policiesResponse.data?.policies ||
          policiesResponse.data?.data ||
          policiesResponse.data ||
          [];

        if (!Array.isArray(policiesData)) {
          policiesData = [];
        }
      } catch (err) {
        console.log("Policies API error:", err);
      }

      // Chats
      let chatsData = [];

      try {
        const chatsResponse = await axios.get(
          `${API_URL}/chat/all`,
          config
        );

        chatsData =
          chatsResponse.data?.chats ||
          chatsResponse.data?.data ||
          chatsResponse.data ||
          [];

        if (!Array.isArray(chatsData)) {
          chatsData = [];
        }
      } catch (err) {
        console.log(
          "All chats API not available. Chat count will remain 0."
        );
      }

      setUsers(usersData);
      setPolicies(policiesData);
      setChats(chatsData);
    } catch (err) {
      console.error("Dashboard error:", err);
      setError("Unable to load dashboard data.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  // ============================
  // STATISTICS
  // ============================

  const totalUsers = users.length;

  const totalPolicies = policies.length;

  const totalChats = chats.length;

  const activePolicies = policies.filter(
    (policy) =>
      policy.status === "Active" ||
      policy.status === "active"
  ).length;

  const inactivePolicies = policies.filter(
    (policy) =>
      policy.status === "Inactive" ||
      policy.status === "inactive"
  ).length;

  // Last 5 users
  const recentUsers = [...users]
    .sort((a, b) => {
      const dateA = new Date(a.createdAt || 0);
      const dateB = new Date(b.createdAt || 0);

      return dateB - dateA;
    })
    .slice(0, 5);

  // Last 5 policies
  const recentPolicies = [...policies]
    .sort((a, b) => {
      const dateA = new Date(a.createdAt || 0);
      const dateB = new Date(b.createdAt || 0);

      return dateB - dateA;
    })
    .slice(0, 5);

  const formatDate = (date) => {
    if (!date) return "Recently";

    const d = new Date(date);

    if (isNaN(d.getTime())) {
      return "Recently";
    }

    return d.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  // ============================
  // LOADING
  // ============================

  if (loading) {
    return (
      <div className="admin-page">
        <AdminSidebar />

        <main className="admin-main">
          <div className="dashboard-loading">
            <FaSyncAlt className="loading-icon" />
            <h3>Loading Dashboard...</h3>
            <p>Fetching latest banking assistant data.</p>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="admin-page">
      {/* SIDEBAR */}
      <AdminSidebar />

      {/* MAIN CONTENT */}
      <main className="admin-main">
        {/* HEADER */}
        <div className="dashboard-header">
          <div>
            <p className="dashboard-label">
              ADMIN DASHBOARD
            </p>

            <h1>
              Welcome back, Admin <span>👋</span>
            </h1>

            <p className="dashboard-subtitle">
              Monitor users, banking policies, chats and
              system activity from one place.
            </p>
          </div>

          <button
            className="refresh-button"
            onClick={fetchDashboardData}
          >
            <FaSyncAlt />
            Refresh
          </button>
        </div>

        {/* ERROR */}
        {error && (
          <div className="dashboard-error">
            <FaExclamationTriangle />
            {error}
          </div>
        )}

        {/* STAT CARDS */}
        <div className="stats-grid">

          {/* USERS */}
          <div className="stat-card">
            <div className="stat-card-top">
              <div className="stat-icon users-icon">
                <FaUsers />
              </div>

              <span className="stat-badge">
                Users
              </span>
            </div>

            <h2>{totalUsers}</h2>

            <p>Total Registered Users</p>

            <button
              onClick={() => navigate("/admin/users")}
              className="stat-link"
            >
              View Users
              <FaArrowRight />
            </button>
          </div>

          {/* POLICIES */}
          <div className="stat-card">
            <div className="stat-card-top">
              <div className="stat-icon policies-icon">
                <FaFileAlt />
              </div>

              <span className="stat-badge">
                Policies
              </span>
            </div>

            <h2>{totalPolicies}</h2>

            <p>Total Banking Policies</p>

            <button
              onClick={() => navigate("/admin/policies")}
              className="stat-link"
            >
              Manage Policies
              <FaArrowRight />
            </button>
          </div>

          {/* CHATS */}
          <div className="stat-card">
            <div className="stat-card-top">
              <div className="stat-icon chats-icon">
                <FaComments />
              </div>

              <span className="stat-badge">
                Chats
              </span>
            </div>

            <h2>{totalChats}</h2>

            <p>Total Chat Conversations</p>

            <button
              onClick={() => navigate("/admin/chats")}
              className="stat-link"
            >
              View Chats
              <FaArrowRight />
            </button>
          </div>

          {/* ACTIVE POLICIES */}
          <div className="stat-card">
            <div className="stat-card-top">
              <div className="stat-icon active-icon">
                <FaCheckCircle />
              </div>

              <span className="stat-badge">
                Active
              </span>
            </div>

            <h2>{activePolicies}</h2>

            <p>Active Banking Policies</p>

            <div className="policy-status">
              <span>
                Active: {activePolicies}
              </span>

              <span>
                Inactive: {inactivePolicies}
              </span>
            </div>
          </div>
        </div>

        {/* QUICK ACTIONS */}
        <section className="dashboard-section">
          <div className="section-heading">
            <div>
              <h2>Quick Actions</h2>
              <p>
                Frequently used administrator functions
              </p>
            </div>
          </div>

          <div className="quick-actions-grid">

            <button
              className="quick-action"
              onClick={() => navigate("/admin/policies")}
            >
              <div className="quick-icon">
                <FaPlus />
              </div>

              <div>
                <h3>Add Policy</h3>
                <p>
                  Upload and manage banking policies
                </p>
              </div>

              <FaArrowRight className="quick-arrow" />
            </button>

            <button
              className="quick-action"
              onClick={() => navigate("/admin/users")}
            >
              <div className="quick-icon">
                <FaUserCog />
              </div>

              <div>
                <h3>Manage Users</h3>
                <p>
                  View and manage registered users
                </p>
              </div>

              <FaArrowRight className="quick-arrow" />
            </button>

            <button
              className="quick-action"
              onClick={() => navigate("/admin/chats")}
            >
              <div className="quick-icon">
                <FaComments />
              </div>

              <div>
                <h3>Manage Chats</h3>
                <p>
                  Monitor user conversations
                </p>
              </div>

              <FaArrowRight className="quick-arrow" />
            </button>

            <button
              className="quick-action"
              onClick={() => navigate("/admin/analytics")}
            >
              <div className="quick-icon">
                <FaChartLine />
              </div>

              <div>
                <h3>Analytics</h3>
                <p>
                  View system statistics
                </p>
              </div>

              <FaArrowRight className="quick-arrow" />
            </button>

          </div>
        </section>

        {/* RECENT ACTIVITY */}
        <div className="activity-grid">

          {/* RECENT USERS */}
          <section className="activity-card">
            <div className="activity-header">
              <div>
                <h2>Recent Users</h2>
                <p>Latest registered users</p>
              </div>

              <button
                onClick={() => navigate("/admin/users")}
              >
                View All
              </button>
            </div>

            {recentUsers.length === 0 ? (
              <div className="empty-state">
                <FaUsers />
                <p>No users found.</p>
              </div>
            ) : (
              <div className="activity-list">
                {recentUsers.map((user, index) => (
                  <div
                    className="activity-item"
                    key={user._id || user.id || index}
                  >
                    <div className="user-avatar">
                      {(
                        user.name ||
                        user.email ||
                        "U"
                      )
                        .charAt(0)
                        .toUpperCase()}
                    </div>

                    <div className="activity-info">
                      <h4>
                        {user.name || "Unnamed User"}
                      </h4>

                      <p>
                        {user.email || "No email"}
                      </p>
                    </div>

                    <span className="activity-date">
                      {formatDate(user.createdAt)}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* RECENT POLICIES */}
          <section className="activity-card">
            <div className="activity-header">
              <div>
                <h2>Recent Policies</h2>
                <p>Latest banking policies</p>
              </div>

              <button
                onClick={() => navigate("/admin/policies")}
              >
                View All
              </button>
            </div>

            {recentPolicies.length === 0 ? (
              <div className="empty-state">
                <FaFileAlt />
                <p>No policies found.</p>
              </div>
            ) : (
              <div className="activity-list">
                {recentPolicies.map(
                  (policy, index) => (
                    <div
                      className="activity-item"
                      key={
                        policy._id ||
                        policy.id ||
                        index
                      }
                    >
                      <div className="policy-avatar">
                        <FaFileAlt />
                      </div>

                      <div className="activity-info">
                        <h4>
                          {policy.title ||
                            "Untitled Policy"}
                        </h4>

                        <p>
                          {policy.category ||
                            "Banking Policy"}
                        </p>
                      </div>

                      <span
                        className={`status-pill ${
                          policy.status
                            ?.toLowerCase() ===
                          "active"
                            ? "status-active"
                            : "status-inactive"
                        }`}
                      >
                        {policy.status ||
                          "Unknown"}
                      </span>
                    </div>
                  )
                )}
              </div>
            )}
          </section>
        </div>

        {/* FOOTER */}
        <div className="dashboard-footer">
          <span>
            Virtual Banking Assistant
          </span>

          <span>
            Admin Control Panel
          </span>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
import { useEffect, useMemo, useState } from "react";
import axios from "axios";

import {
  FaUsers,
  FaFileAlt,
  FaComments,
  FaChartBar,
  FaSync,
  FaArrowUp,
  FaArrowDown,
} from "react-icons/fa";

import AdminSidebar from "../components/AdminSidebar";
import "../styles/Analytics.css";

function Analytics() {
  const [users, setUsers] = useState([]);
  const [policies, setPolicies] = useState([]);
  const [chats, setChats] = useState([]);

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  // =====================================================
  // FETCH ANALYTICS DATA
  // =====================================================

  const fetchAnalytics = async () => {
    try {
      setRefreshing(true);
      setError("");

      const [usersRes, policiesRes, chatsRes] =
        await Promise.all([
          axios.get("http://localhost:5000/api/users"),
          axios.get("http://localhost:5000/api/policies"),
          axios.get("http://localhost:5000/api/chat/all"),
        ]);

      console.log("USERS:", usersRes.data);
      console.log("POLICIES:", policiesRes.data);
      console.log("CHATS:", chatsRes.data);

      // -----------------------------------------------
      // USERS
      // -----------------------------------------------

      const usersData =
        usersRes.data?.users ||
        usersRes.data?.data ||
        (Array.isArray(usersRes.data)
          ? usersRes.data
          : []);

      // -----------------------------------------------
      // POLICIES
      // -----------------------------------------------

      const policiesData =
        policiesRes.data?.policies ||
        policiesRes.data?.data ||
        (Array.isArray(policiesRes.data)
          ? policiesRes.data
          : []);

      // -----------------------------------------------
      // CHATS
      // -----------------------------------------------

      const chatsData =
        chatsRes.data?.chats ||
        chatsRes.data?.data ||
        (Array.isArray(chatsRes.data)
          ? chatsRes.data
          : []);

      setUsers(usersData);
      setPolicies(policiesData);
      setChats(chatsData);
    } catch (err) {
      console.error("ANALYTICS ERROR:", err);

      setError(
        err.response?.data?.message ||
          "Unable to load analytics data."
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  // =====================================================
  // LOAD DATA
  // =====================================================

  useEffect(() => {
    fetchAnalytics();
  }, []);

  // =====================================================
  // MONTHLY CHAT DATA - LAST 8 MONTHS
  // =====================================================

  const monthlyChats = useMemo(() => {
    const now = new Date();

    const months = [];

    for (let i = 7; i >= 0; i--) {
      const date = new Date(
        now.getFullYear(),
        now.getMonth() - i,
        1
      );

      months.push({
        month: date.toLocaleString("en-US", {
          month: "short",
        }),
        monthNumber: date.getMonth(),
        year: date.getFullYear(),
        count: 0,
      });
    }

    chats.forEach((chat) => {
      if (!chat.createdAt) return;

      const date = new Date(chat.createdAt);

      if (isNaN(date.getTime())) return;

      const foundMonth = months.find(
        (item) =>
          item.monthNumber === date.getMonth() &&
          item.year === date.getFullYear()
      );

      if (foundMonth) {
        foundMonth.count += 1;
      }
    });

    return months;
  }, [chats]);

  // =====================================================
  // MAX MONTHLY CHAT VALUE
  // =====================================================

  const maxMonthlyChats = useMemo(() => {
    const max = Math.max(
      ...monthlyChats.map((item) => item.count),
      1
    );

    return max;
  }, [monthlyChats]);

  // =====================================================
  // POLICY CATEGORIES
  // =====================================================

  const policyCategories = useMemo(() => {
    const categoryMap = {};

    policies.forEach((policy) => {
      const category =
        policy.category?.trim() || "Other";

      if (!categoryMap[category]) {
        categoryMap[category] = 0;
      }

      categoryMap[category]++;
    });

    const total = policies.length;

    return Object.entries(categoryMap)
      .map(([category, count]) => ({
        category,
        count,
        percentage:
          total > 0
            ? Math.round((count / total) * 100)
            : 0,
      }))
      .sort((a, b) => b.count - a.count);
  }, [policies]);

  // =====================================================
  // AI RESPONSE RATE
  // =====================================================

  const aiResponseRate = useMemo(() => {
    if (chats.length === 0) {
      return 0;
    }

    const answeredChats = chats.filter(
      (chat) =>
        chat.response &&
        chat.response.trim().length > 0
    ).length;

    return Math.round(
      (answeredChats / chats.length) * 100
    );
  }, [chats]);

  // =====================================================
  // ACTIVE USERS
  // =====================================================

  const activeUsers = useMemo(() => {
    const uniqueUsers = new Set();

    chats.forEach((chat) => {
      const userId =
        chat.userId?._id ||
        chat.userId?.id ||
        chat.userId;

      if (userId) {
        uniqueUsers.add(userId.toString());
      }
    });

    return uniqueUsers.size;
  }, [chats]);

  // =====================================================
  // TOTAL USERS
  // =====================================================

  const totalUsers = users.length;

  // =====================================================
  // TOTAL POLICIES
  // =====================================================

  const totalPolicies = policies.length;

  // =====================================================
  // TOTAL CHATS
  // =====================================================

  const totalChats = chats.length;

  // =====================================================
  // LOADING
  // =====================================================

  if (loading) {
    return (
      <div className="analytics-page">
        <AdminSidebar />

        <main className="analytics-content">
          <div className="analytics-loading">
            <FaSync className="analytics-loading-icon" />

            <h2>Loading Analytics...</h2>

            <p>
              Fetching the latest banking assistant
              statistics.
            </p>
          </div>
        </main>
      </div>
    );
  }

  // =====================================================
  // PAGE
  // =====================================================

  return (
    <div className="analytics-page">
      <AdminSidebar />

      <main className="analytics-content">

        {/* =================================================
            HEADER
        ================================================= */}

        <div className="analytics-header">

          <div>
            <h1>Analytics</h1>

            <p>
              Monitor your Virtual Banking Assistant
              performance.
            </p>
          </div>

          <button
            className="analytics-refresh-btn"
            onClick={fetchAnalytics}
            disabled={refreshing}
          >
            <FaSync
              className={
                refreshing
                  ? "refresh-spinning"
                  : ""
              }
            />

            {refreshing
              ? "Refreshing..."
              : "Refresh"}
          </button>

        </div>

        {/* =================================================
            ERROR
        ================================================= */}

        {error && (
          <div className="analytics-error">
            {error}
          </div>
        )}

        {/* =================================================
            STATISTICS
        ================================================= */}

        <div className="analytics-stat-grid">

          {/* USERS */}

          <div className="analytics-stat-card">

            <div className="analytics-stat-icon">
              <FaUsers />
            </div>

            <div className="analytics-stat-info">

              <span>Total Users</span>

              <strong>{totalUsers}</strong>

              <small className="stat-positive">
                <FaArrowUp />
                {activeUsers} active
              </small>

            </div>

          </div>

          {/* POLICIES */}

          <div className="analytics-stat-card">

            <div className="analytics-stat-icon">
              <FaFileAlt />
            </div>

            <div className="analytics-stat-info">

              <span>Total Policies</span>

              <strong>{totalPolicies}</strong>

              <small className="stat-positive">
                <FaArrowUp />
                Live database
              </small>

            </div>

          </div>

          {/* CHATS */}

          <div className="analytics-stat-card">

            <div className="analytics-stat-icon">
              <FaComments />
            </div>

            <div className="analytics-stat-info">

              <span>Total Chats</span>

              <strong>{totalChats}</strong>

              <small className="stat-positive">
                <FaArrowUp />
                Recorded conversations
              </small>

            </div>

          </div>

          {/* AI RESPONSE RATE */}

          <div className="analytics-stat-card">

            <div className="analytics-stat-icon">
              <FaChartBar />
            </div>

            <div className="analytics-stat-info">

              <span>AI Response Rate</span>

              <strong>
                {aiResponseRate}%
              </strong>

              {aiResponseRate >= 90 ? (
                <small className="stat-positive">
                  <FaArrowUp />
                  Excellent response rate
                </small>
              ) : (
                <small className="stat-negative">
                  <FaArrowDown />
                  Needs improvement
                </small>
              )}

            </div>

          </div>

        </div>

        {/* =================================================
            CHART SECTION
        ================================================= */}

        <div className="analytics-main-grid">

          {/* MONTHLY CHATS */}

          <div className="analytics-panel monthly-panel">

            <div className="panel-heading">

              <div>
                <h2>Monthly AI Chats</h2>

                <p>
                  Chat activity over the last 8 months
                </p>
              </div>

            </div>

            <div className="bar-chart">

              {monthlyChats.map((item) => {

                const height =
                  item.count === 0
                    ? 5
                    : Math.max(
                        (item.count /
                          maxMonthlyChats) *
                          220,
                        12
                      );

                return (
                  <div
                    className="bar-column"
                    key={`${item.year}-${item.monthNumber}`}
                  >

                    <div className="bar-value">
                      {item.count}
                    </div>

                    <div
                      className="bar"
                      style={{
                        height: `${height}px`,
                      }}
                      title={`${item.count} chats`}
                    ></div>

                    <span className="bar-label">
                      {item.month}
                    </span>

                  </div>
                );
              })}

            </div>

          </div>

          {/* POLICY CATEGORIES */}

          <div className="analytics-panel category-panel">

            <div className="panel-heading">

              <div>
                <h2>Policy Categories</h2>

                <p>
                  Distribution of banking policies
                </p>
              </div>

            </div>

            {policyCategories.length === 0 ? (

              <div className="no-analytics-data">
                <FaFileAlt />

                <p>
                  No policy categories available.
                </p>
              </div>

            ) : (

              <div className="category-list">

                {policyCategories.map((item) => (

                  <div
                    className="category-item"
                    key={item.category}
                  >

                    <div className="category-top">

                      <span>
                        {item.category}
                      </span>

                      <strong>
                        {item.percentage}%
                      </strong>

                    </div>

                    <div className="category-progress">

                      <div
                        className="category-progress-fill"
                        style={{
                          width: `${item.percentage}%`,
                        }}
                      ></div>

                    </div>

                    <small>
                      {item.count}{" "}
                      {item.count === 1
                        ? "policy"
                        : "policies"}
                    </small>

                  </div>

                ))}

              </div>
            )}

          </div>

        </div>

        {/* =================================================
            AI PERFORMANCE
        ================================================= */}

        <div className="analytics-performance">

          <div className="panel-heading">

            <div>
              <h2>
                AI Assistant Performance
              </h2>

              <p>
                Current performance overview
              </p>
            </div>

          </div>

          <div className="performance-grid">

            <div className="performance-item">

              <div className="performance-number">
                {aiResponseRate}%
              </div>

              <div>
                <strong>
                  Response Rate
                </strong>

                <p>
                  Chats receiving an AI response
                </p>
              </div>

            </div>

            <div className="performance-item">

              <div className="performance-number">
                {activeUsers}
              </div>

              <div>
                <strong>
                  Active Users
                </strong>

                <p>
                  Users with recorded conversations
                </p>
              </div>

            </div>

            <div className="performance-item">

              <div className="performance-number">
                {totalChats}
              </div>

              <div>
                <strong>
                  Conversations
                </strong>

                <p>
                  Total recorded AI conversations
                </p>
              </div>

            </div>

          </div>

        </div>

      </main>
    </div>
  );
}

export default Analytics;
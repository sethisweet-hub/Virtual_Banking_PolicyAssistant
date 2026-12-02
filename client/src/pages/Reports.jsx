import { useEffect, useState } from "react";
import axios from "axios";
import {
  FaFileAlt,
  FaUsers,
  FaComments,
  FaFilePdf,
  FaFileExcel,
  FaFileCsv,
  FaPrint,
  FaSync,
  FaDownload,
} from "react-icons/fa";

import AdminSidebar from "../components/AdminSidebar";
import "../styles/Reports.css";

function Reports() {
  const [reportType, setReportType] = useState("users");
  const [dateRange, setDateRange] = useState("30");
  const [summary, setSummary] = useState({
    totalUsers: 0,
    activeUsers: 0,
    inactiveUsers: 0,
    totalPolicies: 0,
    activePolicies: 0,
    inactivePolicies: 0,
    totalChats: 0,
    answeredChats: 0,
    unansweredChats: 0,
    aiResponseRate: "0%",
  });

  const [loading, setLoading] = useState(false);

  const API_URL = "http://localhost:5000/api/reports";

  // ============================================
  // FETCH SUMMARY
  // ============================================

  const fetchSummary = async () => {
    try {
      setLoading(true);

      const response = await axios.get(
        `${API_URL}/summary`
      );

      if (response.data.success) {
        setSummary(response.data.summary);
      }
    } catch (error) {
      console.error(
        "Failed to fetch report summary:",
        error
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSummary();
  }, []);

  // ============================================
  // GENERATE REPORT
  // ============================================

  const generateReport = () => {
    fetchSummary();

    alert(
      `${reportType
        .charAt(0)
        .toUpperCase()}${reportType.slice(
        1
      )} report generated successfully.`
    );
  };

  // ============================================
  // DOWNLOAD
  // ============================================

  const downloadReport = (format) => {
    let type = reportType;

    if (type === "ai-performance") {
      type = "chats";
    }

    if (type === "complete") {
      type = "complete";
    }

    const url = `${API_URL}/export/${format}/${type}`;

    window.open(url, "_blank");
  };

  // ============================================
  // PRINT
  // ============================================

  const printReport = () => {
    window.print();
  };

  return (
    <div className="admin-layout">

      <AdminSidebar />

      <main className="reports-page">

        {/* HEADER */}

        <div className="reports-header">
          <div>
            <h1>Reports</h1>

            <p>
              Generate and download system reports.
            </p>
          </div>

          <button
            className="refresh-report-btn"
            onClick={fetchSummary}
            disabled={loading}
          >
            <FaSync
              className={
                loading ? "rotate-icon" : ""
              }
            />

            Refresh
          </button>
        </div>

        {/* REPORT GENERATOR */}

        <div className="report-generator">

          <div className="filter-group">
            <label>Report Type</label>

            <select
              value={reportType}
              onChange={(e) =>
                setReportType(e.target.value)
              }
            >
              <option value="users">
                User Report
              </option>

              <option value="chats">
                Chat Report
              </option>

              <option value="policies">
                Policy Report
              </option>

              <option value="ai-performance">
                AI Performance Report
              </option>

              <option value="complete">
                Complete System Report
              </option>
            </select>
          </div>

          <div className="filter-group">
            <label>Date Range</label>

            <select
              value={dateRange}
              onChange={(e) =>
                setDateRange(e.target.value)
              }
            >
              <option value="today">
                Today
              </option>

              <option value="7">
                Last 7 Days
              </option>

              <option value="30">
                Last 30 Days
              </option>

              <option value="month">
                This Month
              </option>

              <option value="custom">
                Custom Range
              </option>
            </select>
          </div>

          <button
            className="generate-btn"
            onClick={generateReport}
          >
            <FaFileAlt />

            Generate Report
          </button>

        </div>

        {/* STATISTICS */}

        <div className="report-stats">

          <div className="report-card">
            <div className="report-card-icon">
              <FaUsers />
            </div>

            <div>
              <span>Total Users</span>

              <h2>{summary.totalUsers}</h2>
            </div>
          </div>

          <div className="report-card">
            <div className="report-card-icon">
              <FaComments />
            </div>

            <div>
              <span>Total Chats</span>

              <h2>{summary.totalChats}</h2>
            </div>
          </div>

          <div className="report-card">
            <div className="report-card-icon">
              <FaFileAlt />
            </div>

            <div>
              <span>Total Policies</span>

              <h2>{summary.totalPolicies}</h2>
            </div>
          </div>

          <div className="report-card">
            <div className="report-card-icon">
              <FaComments />
            </div>

            <div>
              <span>AI Response Rate</span>

              <h2>
                {summary.aiResponseRate}
              </h2>
            </div>
          </div>

        </div>

        {/* EXTRA STATISTICS */}

        <div className="secondary-stats">

          <div>
            <span>Active Users</span>
            <strong>
              {summary.activeUsers}
            </strong>
          </div>

          <div>
            <span>Inactive Users</span>
            <strong>
              {summary.inactiveUsers}
            </strong>
          </div>

          <div>
            <span>Active Policies</span>
            <strong>
              {summary.activePolicies}
            </strong>
          </div>

          <div>
            <span>Inactive Policies</span>
            <strong>
              {summary.inactivePolicies}
            </strong>
          </div>

          <div>
            <span>Answered Questions</span>
            <strong>
              {summary.answeredChats}
            </strong>
          </div>

          <div>
            <span>Unanswered Questions</span>
            <strong>
              {summary.unansweredChats}
            </strong>
          </div>

        </div>

        {/* EXPORT SECTION */}

        <div className="export-section">

          <div className="section-title">
            <div>
              <h2>Export Report</h2>

              <p>
                Download the selected report
                in your preferred format.
              </p>
            </div>
          </div>

          <div className="export-buttons">

            <button
              onClick={() =>
                downloadReport("pdf")
              }
              className="export-btn"
            >
              <FaFilePdf />

              <span>
                <strong>PDF</strong>
                <small>
                  Download PDF
                </small>
              </span>
            </button>

            <button
              onClick={() =>
                downloadReport("excel")
              }
              className="export-btn"
            >
              <FaFileExcel />

              <span>
                <strong>Excel</strong>
                <small>
                  Download Excel
                </small>
              </span>
            </button>

            <button
              onClick={() =>
                downloadReport("csv")
              }
              className="export-btn"
            >
              <FaFileCsv />

              <span>
                <strong>CSV</strong>
                <small>
                  Download CSV
                </small>
              </span>
            </button>

            <button
              onClick={printReport}
              className="export-btn"
            >
              <FaPrint />

              <span>
                <strong>Print</strong>
                <small>
                  Print report
                </small>
              </span>
            </button>

          </div>
        </div>

        {/* RECENT REPORTS */}

        <div className="recent-reports">

          <div className="section-title">
            <div>
              <h2>Recent Reports</h2>

              <p>
                Reports available for download.
              </p>
            </div>
          </div>

          <div className="reports-table-wrapper">

            <table className="reports-table">

              <thead>
                <tr>
                  <th>Report Name</th>
                  <th>Type</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>

                <tr>
                  <td>
                    <div className="report-name">
                      <FaUsers />
                      User Report
                    </div>
                  </td>

                  <td>Users</td>

                  <td>
                    {new Date().toLocaleDateString(
                      "en-IN"
                    )}
                  </td>

                  <td>
                    <span className="status-ready">
                      Ready
                    </span>
                  </td>

                  <td>
                    <button
                      className="table-download"
                      onClick={() => {
                        setReportType("users");
                        downloadReport(
                          "pdf"
                        );
                      }}
                    >
                      <FaDownload />
                      Download
                    </button>
                  </td>
                </tr>

                <tr>
                  <td>
                    <div className="report-name">
                      <FaComments />
                      Chat Report
                    </div>
                  </td>

                  <td>Chats</td>

                  <td>
                    {new Date().toLocaleDateString(
                      "en-IN"
                    )}
                  </td>

                  <td>
                    <span className="status-ready">
                      Ready
                    </span>
                  </td>

                  <td>
                    <button
                      className="table-download"
                      onClick={() => {
                        setReportType("chats");
                        downloadReport(
                          "pdf"
                        );
                      }}
                    >
                      <FaDownload />
                      Download
                    </button>
                  </td>
                </tr>

                <tr>
                  <td>
                    <div className="report-name">
                      <FaFileAlt />
                      Policy Report
                    </div>
                  </td>

                  <td>Policies</td>

                  <td>
                    {new Date().toLocaleDateString(
                      "en-IN"
                    )}
                  </td>

                  <td>
                    <span className="status-ready">
                      Ready
                    </span>
                  </td>

                  <td>
                    <button
                      className="table-download"
                      onClick={() => {
                        setReportType(
                          "policies"
                        );

                        downloadReport(
                          "pdf"
                        );
                      }}
                    >
                      <FaDownload />
                      Download
                    </button>
                  </td>
                </tr>

                <tr>
                  <td>
                    <div className="report-name">
                      <FaFileAlt />
                      Complete System Report
                    </div>
                  </td>

                  <td>Complete</td>

                  <td>
                    {new Date().toLocaleDateString(
                      "en-IN"
                    )}
                  </td>

                  <td>
                    <span className="status-ready">
                      Ready
                    </span>
                  </td>

                  <td>
                    <button
                      className="table-download"
                      onClick={() => {
                        setReportType(
                          "complete"
                        );

                        downloadReport(
                          "pdf"
                        );
                      }}
                    >
                      <FaDownload />
                      Download
                    </button>
                  </td>
                </tr>

              </tbody>

            </table>

          </div>

        </div>

      </main>
    </div>
  );
}

export default Reports;
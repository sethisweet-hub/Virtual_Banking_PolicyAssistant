
import { useCallback, useEffect, useState } from "react";
import axios from "axios";
import {
  FaQuestionCircle,
  FaSyncAlt,
  FaCheckCircle,
  FaTrash,
  FaTimes,
  FaUser,
  FaComments,
} from "react-icons/fa";
import AdminSidebar from "../components/AdminSidebar";
import "../styles/AdminUnansweredQuestions.css";

const API_URL = "http://localhost:5000/api/unanswered";

function AdminUnansweredQuestions() {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedQuestion, setSelectedQuestion] = useState(null);
  const [adminResponse, setAdminResponse] = useState("");
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState("");

  const fetchQuestions = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const response = await axios.get(API_URL);
      const data = response.data;

      setQuestions(
        Array.isArray(data)
          ? data
          : Array.isArray(data.questions)
          ? data.questions
          : []
      );
    } catch (err) {
      console.error("Failed to load unanswered questions:", err);
      setError(
        err.response?.data?.message ||
          "Unable to load unanswered questions. Check that the backend is running."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchQuestions();
  }, [fetchQuestions]);

  const pendingCount = questions.filter(
    (question) => question.status === "Pending"
  ).length;

  const resolvedCount = questions.filter(
    (question) => question.status === "Resolved"
  ).length;

  const filteredQuestions = questions.filter((question) => {
    const searchText = search.trim().toLowerCase();

    const matchesSearch =
      !searchText ||
      question.question?.toLowerCase().includes(searchText) ||
      question.userId?.name?.toLowerCase().includes(searchText) ||
      question.userId?.email?.toLowerCase().includes(searchText) ||
      question.userId?.customerId?.toLowerCase().includes(searchText);

    const matchesStatus =
      statusFilter === "All" || question.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const openResolveDialog = (question) => {
    setSelectedQuestion(question);
    setAdminResponse(question.adminResponse || "");
    setNotice("");
  };

  const closeResolveDialog = () => {
    if (saving) return;

    setSelectedQuestion(null);
    setAdminResponse("");
  };

  const resolveQuestion = async (event) => {
    event.preventDefault();

    if (!selectedQuestion) return;

    if (!adminResponse.trim()) {
      setNotice("Please enter a response before resolving the question.");
      return;
    }

    setSaving(true);
    setNotice("");

    try {
      const response = await axios.put(
        `${API_URL}/${selectedQuestion._id}/resolve`,
        { adminResponse: adminResponse.trim() }
      );

      const updatedQuestion = response.data.question;

      setQuestions((currentQuestions) =>
        currentQuestions.map((question) =>
          question._id === selectedQuestion._id
            ? updatedQuestion
              ? { ...question, ...updatedQuestion }
              : {
                  ...question,
                  status: "Resolved",
                  adminResponse: adminResponse.trim(),
                  resolvedAt: new Date().toISOString(),
                }
            : question
        )
      );

      setSelectedQuestion(null);
      setAdminResponse("");
      setNotice("");
    } catch (err) {
      console.error("Failed to resolve question:", err);
      setNotice(
        err.response?.data?.message ||
          "Could not resolve the question. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  const deleteQuestion = async (question) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this unanswered question?"
    );

    if (!confirmed) return;

    setError("");
    setNotice("");

    try {
      await axios.delete(`${API_URL}/${question._id}`);

      setQuestions((currentQuestions) =>
        currentQuestions.filter((item) => item._id !== question._id)
      );

      if (selectedQuestion?._id === question._id) {
        setSelectedQuestion(null);
        setAdminResponse("");
      }

      setNotice("Question deleted successfully.");
    } catch (err) {
      console.error("Failed to delete question:", err);
      setError(
        err.response?.data?.message ||
          "Could not delete the question. Please try again."
      );
    }
  };

  const formatDate = (date) => {
    if (!date) return "—";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return "—";

    return parsedDate.toLocaleString();
  };

  return (
    <div className="admin-unanswered-layout">
      <AdminSidebar />

      <main className="unanswered-main">
        <header className="unanswered-header">
          <div>
            <span className="unanswered-eyebrow">ADMIN MANAGEMENT</span>
            <h1>
              <FaQuestionCircle /> Unanswered Questions
            </h1>
            <p>
              Review questions the Virtual Banking Assistant could not answer
              and record a response for the user.
            </p>
          </div>

          <button
            type="button"
            className="unanswered-refresh"
            onClick={fetchQuestions}
            disabled={loading}
          >
            <FaSyncAlt className={loading ? "unanswered-spinning" : ""} />
            Refresh
          </button>
        </header>

        {notice && !selectedQuestion && (
          <div className="unanswered-notice" role="status">
            {notice}
            <button
              type="button"
              aria-label="Dismiss notice"
              onClick={() => setNotice("")}
            >
              <FaTimes />
            </button>
          </div>
        )}

        {error && (
          <div className="unanswered-error" role="alert">
            {error}
            <button type="button" onClick={() => setError("")}>
              <FaTimes />
            </button>
          </div>
        )}

        <section className="unanswered-stats">
          <article className="unanswered-stat-card">
            <div className="unanswered-stat-icon total">
              <FaQuestionCircle />
            </div>
            <div>
              <span>Total Questions</span>
              <strong>{questions.length}</strong>
            </div>
          </article>

          <article className="unanswered-stat-card">
            <div className="unanswered-stat-icon pending">
              <FaComments />
            </div>
            <div>
              <span>Pending</span>
              <strong>{pendingCount}</strong>
            </div>
          </article>

          <article className="unanswered-stat-card">
            <div className="unanswered-stat-icon resolved">
              <FaCheckCircle />
            </div>
            <div>
              <span>Resolved</span>
              <strong>{resolvedCount}</strong>
            </div>
          </article>
        </section>

        <section className="unanswered-content">
          <div className="unanswered-toolbar">
            <div>
              <h2>Question Records</h2>
              <p>Review and manage user questions.</p>
            </div>

            <div className="unanswered-filters">
              <input
                type="search"
                placeholder="Search question or user..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                aria-label="Search questions"
              />

              <select
                value={statusFilter}
                onChange={(event) => setStatusFilter(event.target.value)}
                aria-label="Filter by status"
              >
                <option value="All">All statuses</option>
                <option value="Pending">Pending</option>
                <option value="Resolved">Resolved</option>
              </select>
            </div>
          </div>

          {loading ? (
            <div className="unanswered-state">
              <FaSyncAlt className="unanswered-spinning" />
              <p>Loading questions...</p>
            </div>
          ) : filteredQuestions.length === 0 ? (
            <div className="unanswered-state">
              <FaQuestionCircle />
              <h3>No questions found</h3>
              <p>
                {questions.length === 0
                  ? "Unanswered questions will appear here when the assistant records them."
                  : "Try changing your search or status filter."}
              </p>
            </div>
          ) : (
            <div className="unanswered-table-wrap">
              <table className="unanswered-table">
                <thead>
                  <tr>
                    <th>Question / User</th>
                    <th>Chat Response</th>
                    <th>Submitted</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredQuestions.map((question) => (
                    <tr key={question._id}>
                      <td>
                        <div className="unanswered-question-text">
                          {question.question}
                        </div>

                        <div className="unanswered-user-details">
                          <FaUser />
                          <span>
                            {question.userId?.name || "Unknown user"}
                          </span>
                        </div>

                        <div className="unanswered-user-email">
                          {question.userId?.email || "No email available"}
                        </div>

                        {question.userId?.customerId && (
                          <div className="unanswered-customer-id">
                            Customer ID: {question.userId.customerId}
                          </div>
                        )}
                      </td>

                      <td>
                        <div className="unanswered-chat-response">
                          {question.chatId?.response ||
                            "No saved chat response."}
                        </div>
                      </td>

                      <td className="unanswered-date">
                        {formatDate(question.createdAt)}
                      </td>

                      <td>
                        <span
                          className={`unanswered-status ${
                            question.status === "Resolved"
                              ? "is-resolved"
                              : "is-pending"
                          }`}
                        >
                          {question.status || "Pending"}
                        </span>

                        {question.resolvedAt && (
                          <div className="unanswered-resolved-date">
                            Resolved: {formatDate(question.resolvedAt)}
                          </div>
                        )}
                      </td>

                      <td>
                        <div className="unanswered-actions">
                          <button
                            type="button"
                            className="unanswered-action resolve"
                            onClick={() => openResolveDialog(question)}
                          >
                            <FaCheckCircle />
                            {question.status === "Resolved"
                              ? "View / Edit"
                              : "Resolve"}
                          </button>

                          <button
                            type="button"
                            className="unanswered-action delete"
                            onClick={() => deleteQuestion(question)}
                          >
                            <FaTrash />
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <div className="unanswered-footer">
            Showing {filteredQuestions.length} of {questions.length} questions
          </div>
        </section>

        {selectedQuestion && (
          <div
            className="unanswered-modal-overlay"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) {
                closeResolveDialog();
              }
            }}
          >
            <section
              className="unanswered-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="unanswered-modal-title"
            >
              <div className="unanswered-modal-header">
                <div>
                  <span className="unanswered-eyebrow">ADMIN RESPONSE</span>
                  <h2 id="unanswered-modal-title">
                    {selectedQuestion.status === "Resolved"
                      ? "Update Response"
                      : "Resolve Question"}
                  </h2>
                </div>

                <button
                  type="button"
                  className="unanswered-modal-close"
                  onClick={closeResolveDialog}
                  disabled={saving}
                  aria-label="Close dialog"
                >
                  <FaTimes />
                </button>
              </div>

              <div className="unanswered-modal-question">
                <span>User's question</span>
                <p>{selectedQuestion.question}</p>
              </div>

              <form onSubmit={resolveQuestion}>
                <label htmlFor="adminResponse">
                  Response to the user
                </label>

                <textarea
                  id="adminResponse"
                  value={adminResponse}
                  onChange={(event) => setAdminResponse(event.target.value)}
                  placeholder="Enter a helpful response based on the applicable bank policy..."
                  rows={6}
                  maxLength={5000}
                  required
                />

                {notice && (
                  <p className="unanswered-modal-error" role="alert">
                    {notice}
                  </p>
                )}

                <div className="unanswered-modal-actions">
                  <button
                    type="button"
                    className="unanswered-cancel"
                    onClick={closeResolveDialog}
                    disabled={saving}
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="unanswered-submit"
                    disabled={saving}
                  >
                    <FaCheckCircle />
                    {saving ? "Saving..." : "Save & Resolve"}
                  </button>
                </div>
              </form>
            </section>
          </div>
        )}
      </main>
    </div>
  );
}

export default AdminUnansweredQuestions;

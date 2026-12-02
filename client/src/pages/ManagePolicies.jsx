import { useEffect, useState } from "react";
import axios from "axios";
import {
  FaPlus,
  FaSearch,
  FaEdit,
  FaTrash,
  FaFileAlt,
  FaEye,
  FaTimes,
  FaCalendarAlt,
  FaTag,
  FaCheckCircle,
  FaBan,
} from "react-icons/fa";

import AdminSidebar from "../components/AdminSidebar";
import "../styles/ManagePolicies.css";

function ManagePolicies() {
  const [search, setSearch] = useState("");
  const [policies, setPolicies] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [policyFile, setPolicyFile] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const [policy, setPolicy] = useState({
    title: "",
    category: "Loans",
    keywords: "",
    description: "",
    status: "Active",
  });

  // ==========================
  // LOAD POLICIES
  // ==========================

  const fetchPolicies = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/policies"
      );

      setPolicies(res.data.policies || []);
    } catch (error) {
      console.error("Error loading policies:", error);

      alert(
        error.response?.data?.message ||
          "Unable to load policies."
      );
    }
  };

  useEffect(() => {
    fetchPolicies();
  }, []);

  // ==========================
  // HANDLE INPUT
  // ==========================

  const handleChange = (e) => {
    setPolicy({
      ...policy,
      [e.target.name]: e.target.value,
    });
  };

  // ==========================
  // RESET FORM
  // ==========================

  const resetForm = () => {
    setEditingId(null);

    setPolicy({
      title: "",
      category: "Loans",
      keywords: "",
      description: "",
      status: "Active",
    });

    setPolicyFile(null);
  };

  // ==========================
  // OPEN ADD FORM
  // ==========================

  const openAddForm = () => {
    resetForm();
    setShowForm(true);
  };

  // ==========================
  // CLOSE FORM
  // ==========================

  const closeForm = () => {
    setShowForm(false);
    resetForm();
  };

  // ==========================
  // FILE CHANGE
  // ==========================

  const handleFileChange = (e) => {
    const file = e.target.files[0];

    if (!file) {
      setPolicyFile(null);
      return;
    }

    const fileName = file.name.toLowerCase();

    const isPDF = fileName.endsWith(".pdf");
    const isDOCX = fileName.endsWith(".docx");

    if (!isPDF && !isDOCX) {
      alert("Only PDF and DOCX files are allowed.");

      e.target.value = "";
      setPolicyFile(null);

      return;
    }

    setPolicyFile(file);
  };

  // ==========================
  // SAVE / UPDATE POLICY
  // ==========================

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!policyFile && !editingId) {
      alert("Please select a PDF or DOCX policy file.");
      return;
    }

    try {
      const formData = new FormData();

      formData.append("title", policy.title);
      formData.append("category", policy.category);
      formData.append("keywords", policy.keywords);
      formData.append("description", policy.description);
      formData.append("status", policy.status);

      if (policyFile) {
        formData.append("policyFile", policyFile);
      }

      if (editingId) {
        await axios.put(
          `http://localhost:5000/api/policies/${editingId}`,
          formData
        );

        alert("Policy updated successfully.");
      } else {
        await axios.post(
          "http://localhost:5000/api/policies",
          formData
        );

        alert("Policy uploaded successfully.");
      }

      closeForm();
      fetchPolicies();
    } catch (error) {
      console.error("Policy error:", error);

      alert(
        error.response?.data?.message ||
          "Failed to save policy."
      );
    }
  };

  // ==========================
  // EDIT POLICY
  // ==========================

  const editPolicy = (item) => {
    setEditingId(item._id);

    setPolicy({
      title: item.title || "",
      category: item.category || "Loans",
      keywords: item.keywords
        ? item.keywords.join(", ")
        : "",
      description: item.description || "",
      status: item.status || "Active",
    });

    setPolicyFile(null);
    setShowForm(true);
  };

  // ==========================
  // DELETE POLICY
  // ==========================

  const deletePolicy = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this policy?"
    );

    if (!confirmDelete) {
      return;
    }

    try {
      await axios.delete(
        `http://localhost:5000/api/policies/${id}`
      );

      alert("Policy deleted successfully.");

      fetchPolicies();
    } catch (error) {
      console.error("Delete error:", error);

      alert(
        error.response?.data?.message ||
          "Failed to delete policy."
      );
    }
  };

  // ==========================
  // VIEW POLICY
  // ==========================

  const viewPolicy = (item) => {
    if (!item.filePath) {
      alert("No policy file is available.");
      return;
    }

    const fileUrl =
      `http://localhost:5000/` +
      item.filePath.replace(/\\/g, "/");

    window.open(
      fileUrl,
      "_blank",
      "noopener,noreferrer"
    );
  };

  // ==========================
  // SEARCH
  // ==========================

  const filteredPolicies = policies.filter((item) => {
    const title =
      item.title?.toLowerCase() || "";

    const category =
      item.category?.toLowerCase() || "";

    const keywords =
      item.keywords
        ?.join(" ")
        .toLowerCase() || "";

    const description =
      item.description?.toLowerCase() || "";

    const searchText =
      search.toLowerCase().trim();

    return (
      title.includes(searchText) ||
      category.includes(searchText) ||
      keywords.includes(searchText) ||
      description.includes(searchText)
    );
  });

  // ==========================
  // FORMAT DATE
  // ==========================

  const formatDate = (date) => {
    if (!date) return "Not available";

    return new Date(date).toLocaleDateString(
      "en-IN",
      {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }
    );
  };

  return (
    <div className="manage-policy-page">

      {/* ==========================
          SIDEBAR
      ========================== */}

      <AdminSidebar />

      {/* ==========================
          MAIN CONTENT
      ========================== */}

      <main className="policy-content">

        {/* ==========================
            HEADER
        ========================== */}

        <div className="page-header">

          <div>
            <h1>Manage Banking Policies</h1>

            <p>
              Add, update and manage banking
              policies for the AI assistant.
            </p>
          </div>

          <button
            type="button"
            className="add-policy-btn"
            onClick={openAddForm}
          >
            <FaPlus />
            Add Policy
          </button>

        </div>

        {/* ==========================
            SEARCH
        ========================== */}

        <div className="search-box">

          <FaSearch />

          <input
            type="text"
            placeholder="Search by policy name, category or keyword..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />

        </div>

        {/* ==========================
            SUMMARY
        ========================== */}

        <div className="policy-summary">

          <div className="summary-card">
            <div className="summary-icon">
              <FaFileAlt />
            </div>

            <div>
              <span>Total Policies</span>
              <strong>{policies.length}</strong>
            </div>
          </div>

          <div className="summary-card">
            <div className="summary-icon active-icon">
              <FaCheckCircle />
            </div>

            <div>
              <span>Active Policies</span>
              <strong>
                {
                  policies.filter(
                    (item) =>
                      item.status === "Active"
                  ).length
                }
              </strong>
            </div>
          </div>

          <div className="summary-card">
            <div className="summary-icon inactive-icon">
              <FaBan />
            </div>

            <div>
              <span>Inactive Policies</span>
              <strong>
                {
                  policies.filter(
                    (item) =>
                      item.status !== "Active"
                  ).length
                }
              </strong>
            </div>
          </div>

        </div>

        {/* ==========================
            POLICY LIBRARY
        ========================== */}

        <section className="policy-library">

          <div className="library-header">

            <div>
              <h2>
                <FaFileAlt />
                Policy Library
              </h2>

              <p>
                {filteredPolicies.length} policies
                available
              </p>
            </div>

          </div>

          {/* ==========================
              NO POLICIES
          ========================== */}

          {filteredPolicies.length === 0 ? (

            <div className="no-policy">

              <FaFileAlt />

              <h3>
                {search
                  ? "No Matching Policies"
                  : "No Policies Found"}
              </h3>

              <p>
                {search
                  ? "Try searching with another keyword."
                  : 'Click "Add Policy" to upload your first banking policy.'}
              </p>

            </div>

          ) : (

            <div className="policy-cards">

              {filteredPolicies.map((item) => (

                <div
                  className="policy-card"
                  key={item._id}
                >

                  {/* ==========================
                      CARD TOP
                  ========================== */}

                  <div className="policy-card-top">

                    <div className="policy-file-icon">
                      <FaFileAlt />
                    </div>

                    <div className="policy-title-area">

                      <h3>
                        {item.title}
                      </h3>

                      <span className="policy-category">
                        <FaTag />
                        {item.category}
                      </span>

                    </div>

                    <span
                      className={
                        item.status === "Active"
                          ? "status-badge active"
                          : "status-badge inactive"
                      }
                    >
                      {item.status === "Active" ? (
                        <FaCheckCircle />
                      ) : (
                        <FaBan />
                      )}

                      {item.status}
                    </span>

                  </div>

                  {/* ==========================
                      DESCRIPTION
                  ========================== */}

                  <p className="policy-description">
                    {item.description ||
                      "No description available."}
                  </p>

                  {/* ==========================
                      KEYWORDS
                  ========================== */}

                  {item.keywords?.length > 0 && (

                    <div className="keyword-section">

                      {item.keywords
                        .slice(0, 5)
                        .map((keyword, index) => (

                          <span
                            className="keyword"
                            key={index}
                          >
                            {keyword}
                          </span>

                        ))}

                    </div>

                  )}

                  {/* ==========================
                      FILE INFORMATION
                  ========================== */}

                  <div className="policy-meta">

                    <div>
                      <FaFileAlt />

                      <span>
                        {item.fileName ||
                          "No file attached"}
                      </span>
                    </div>

                    <div>
                      <FaCalendarAlt />

                      <span>
                        {formatDate(
                          item.createdAt
                        )}
                      </span>
                    </div>

                  </div>

                  {/* ==========================
                      ACTIONS
                  ========================== */}

                  <div className="policy-actions">

                    <button
                      type="button"
                      className="view-policy-btn"
                      onClick={() =>
                        viewPolicy(item)
                      }
                    >
                      <FaEye />
                      View
                    </button>

                    <button
                      type="button"
                      className="edit-policy-btn"
                      onClick={() =>
                        editPolicy(item)
                      }
                    >
                      <FaEdit />
                      Edit
                    </button>

                    <button
                      type="button"
                      className="delete-policy-btn"
                      onClick={() =>
                        deletePolicy(item._id)
                      }
                    >
                      <FaTrash />
                      Delete
                    </button>

                  </div>

                </div>

              ))}

            </div>

          )}

        </section>

      </main>

      {/* ==========================
          ADD / EDIT MODAL
      ========================== */}

      {showForm && (

        <div className="policy-modal-overlay">

          <div className="policy-modal">

            {/* MODAL HEADER */}

            <div className="modal-header">

              <div>

                <h2>
                  <FaFileAlt />

                  {editingId
                    ? "Update Policy"
                    : "Add New Policy"}
                </h2>

                <p>
                  {editingId
                    ? "Update banking policy details."
                    : "Upload a banking policy PDF or DOCX file."}
                </p>

              </div>

              <button
                type="button"
                className="close-modal-btn"
                onClick={closeForm}
              >
                <FaTimes />
              </button>

            </div>

            {/* FORM */}

            <form
              onSubmit={handleSubmit}
              className="policy-form"
            >

              <div className="form-group">

                <label>
                  Policy Title
                </label>

                <input
                  type="text"
                  name="title"
                  placeholder="Enter policy title"
                  value={policy.title}
                  onChange={handleChange}
                  required
                />

              </div>

              <div className="form-row">

                <div className="form-group">

                  <label>
                    Category
                  </label>

                  <select
                    name="category"
                    value={policy.category}
                    onChange={handleChange}
                  >
                    <option value="Loans">
                      Loans
                    </option>

                    <option value="Accounts">
                      Accounts
                    </option>

                    <option value="Cards">
                      Cards
                    </option>

                    <option value="Deposits">
                      Deposits
                    </option>

                    <option value="Verification">
                      Verification
                    </option>

                    <option value="RBI">
                      RBI Guidelines
                    </option>

                  </select>

                </div>

                <div className="form-group">

                  <label>
                    Status
                  </label>

                  <select
                    name="status"
                    value={policy.status}
                    onChange={handleChange}
                  >
                    <option value="Active">
                      Active
                    </option>

                    <option value="Inactive">
                      Inactive
                    </option>

                  </select>

                </div>

              </div>

              <div className="form-group">

                <label>
                  Keywords
                </label>

                <input
                  type="text"
                  name="keywords"
                  placeholder="loan, interest, eligibility"
                  value={policy.keywords}
                  onChange={handleChange}
                />

                <small>
                  Separate keywords with commas.
                </small>

              </div>

              <div className="form-group">

                <label>
                  Description
                </label>

                <textarea
                  rows="5"
                  name="description"
                  placeholder="Enter policy description"
                  value={policy.description}
                  onChange={handleChange}
                  required
                />

              </div>

              <div className="form-group">

                <label>
                  Upload Policy File
                </label>

                <div className="file-upload">

                  <input
                    type="file"
                    accept=".pdf,.docx"
                    onChange={handleFileChange}
                  />

                  <div className="upload-info">

                    <FaFileAlt />

                    <span>
                      Choose PDF or DOCX file
                    </span>

                  </div>

                  <small>
                    Accepted formats: PDF, DOCX
                  </small>

                </div>

              </div>

              {policyFile && (

                <div className="selected-file">

                  <FaFileAlt />

                  <span>
                    {policyFile.name}
                  </span>

                </div>

              )}

              {editingId && !policyFile && (

                <div className="existing-file">

                  <FaCheckCircle />

                  <span>
                    Existing policy file will
                    remain unchanged.
                  </span>

                </div>

              )}

              {/* FORM BUTTONS */}

              <div className="form-buttons">

                <button
                  type="button"
                  className="cancel-btn"
                  onClick={closeForm}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="save-btn"
                >
                  {editingId
                    ? "Update Policy"
                    : "Upload Policy"}
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </div>
  );
}

export default ManagePolicies;
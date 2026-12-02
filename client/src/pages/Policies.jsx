import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import "../styles/Policies.css";

function Policies() {
  const [policies, setPolicies] = useState([]);
  const [selectedPolicy, setSelectedPolicy] = useState(null);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Categories");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // =====================================================
  // GET POLICIES FROM MONGODB
  // =====================================================

  useEffect(() => {
    fetchPolicies();
  }, []);

  const fetchPolicies = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        "http://localhost:5000/api/policies"
      );

      const data = await response.json();

      console.log("POLICIES FROM SERVER:", data);

      if (data.success) {
        setPolicies(data.policies || []);
      } else {
        setError(data.message || "Unable to load policies.");
      }
    } catch (error) {
      console.error("GET POLICIES ERROR:", error);

      setError(
        "Unable to connect to the server. Please make sure your backend is running."
      );
    } finally {
      setLoading(false);
    }
  };

  // =====================================================
  // SEARCH + CATEGORY FILTER
  // =====================================================

  const filteredPolicies = policies.filter((policy) => {
    const searchText = search.toLowerCase().trim();

    const matchesSearch =
      policy.title?.toLowerCase().includes(searchText) ||
      policy.description?.toLowerCase().includes(searchText) ||
      policy.category?.toLowerCase().includes(searchText) ||
      policy.keywords?.some((keyword) =>
        keyword.toLowerCase().includes(searchText)
      );

    const matchesCategory =
      category === "All Categories" ||
      policy.category === category;

    return matchesSearch && matchesCategory;
  });

  // =====================================================
  // VIEW POLICY
  // =====================================================

  const viewPolicy = (policy) => {
    console.log("VIEW POLICY:", policy);

    setSelectedPolicy(policy);
  };

  return (
    <div className="policies-page">

      <Sidebar />

      <main className="policies-content">

        {/* =================================================
            HEADER
        ================================================= */}

        <div className="policies-header">

          <h1>Banking Policies</h1>

          <p>
            Search and explore banking policies, guidelines,
            and rules.
          </p>

        </div>

        {/* =================================================
            SEARCH
        ================================================= */}

        <div className="policy-search">

          <input
            type="text"
            placeholder="Search banking policies..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >

            <option value="All Categories">
              All Categories
            </option>

            <option value="KYC">
              KYC
            </option>

            <option value="Loans">
              Loans
            </option>

            <option value="Credit Cards">
              Credit Cards
            </option>

            <option value="Accounts">
              Accounts
            </option>

            <option value="RBI Guidelines">
              RBI Guidelines
            </option>

          </select>

        </div>

        {/* =================================================
            LOADING
        ================================================= */}

        {loading && (
          <div style={{ padding: "30px", textAlign: "center" }}>
            <h3>Loading banking policies...</h3>
          </div>
        )}

        {/* =================================================
            ERROR
        ================================================= */}

        {!loading && error && (
          <div
            style={{
              padding: "25px",
              margin: "20px 0",
              background: "#fff0f0",
              border: "1px solid #ffcccc",
              borderRadius: "10px",
              color: "#c62828",
            }}
          >
            {error}
          </div>
        )}

        {/* =================================================
            POLICY GRID
        ================================================= */}

        {!loading && !error && (

          <div className="policy-grid">

            {filteredPolicies.length > 0 ? (

              filteredPolicies.map((policy) => (

                <div
                  className="policy-card"
                  key={policy._id}
                >

                  {/* TITLE */}

                  <h2>
                    {policy.title}
                  </h2>

                  {/* CATEGORY */}

                  <span>
                    {policy.category}
                  </span>

                  {/* DESCRIPTION */}

                  <p>
                    {policy.description}
                  </p>

                  {/* STATUS */}

                  {policy.status && (
                    <small
                      style={{
                        display: "block",
                        marginTop: "8px",
                        color:
                          policy.status === "Active"
                            ? "green"
                            : "#888",
                      }}
                    >
                      Status: {policy.status}
                    </small>
                  )}

                  {/* VIEW BUTTON */}

                  <button
                    onClick={() => viewPolicy(policy)}
                  >
                    View Policy
                  </button>

                </div>

              ))

            ) : (

              <div
                style={{
                  gridColumn: "1 / -1",
                  textAlign: "center",
                  padding: "50px",
                }}
              >

                <h3>
                  No policies found
                </h3>

                <p>
                  Try another search or category.
                </p>

              </div>

            )}

          </div>

        )}

      </main>

      {/* =====================================================
          POLICY DETAILS POPUP
      ===================================================== */}

      {selectedPolicy && (

        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0, 0, 0, 0.55)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 9999,
            padding: "20px",
          }}

          onClick={() => setSelectedPolicy(null)}
        >

          <div
            style={{
              width: "750px",
              maxWidth: "95%",
              maxHeight: "85vh",
              overflowY: "auto",
              background: "#fff",
              borderRadius: "14px",
              padding: "30px",
              position: "relative",
              boxShadow:
                "0 15px 50px rgba(0,0,0,0.3)",
            }}

            onClick={(e) => e.stopPropagation()}
          >

            {/* CLOSE */}

            <button
              onClick={() => setSelectedPolicy(null)}
              style={{
                position: "absolute",
                right: "18px",
                top: "12px",
                border: "none",
                background: "transparent",
                fontSize: "30px",
                cursor: "pointer",
                color: "#333",
              }}
            >
              ×
            </button>

            {/* TITLE */}

            <h1
              style={{
                color: "#0645ad",
                marginBottom: "10px",
                paddingRight: "40px",
              }}
            >
              {selectedPolicy.title}
            </h1>

            {/* CATEGORY */}

            <span
              style={{
                display: "inline-block",
                padding: "6px 14px",
                background: "#e8f0ff",
                color: "#0645ad",
                borderRadius: "20px",
                marginBottom: "20px",
              }}
            >
              {selectedPolicy.category}
            </span>

            {/* DESCRIPTION */}

            <p
              style={{
                lineHeight: "1.7",
                color: "#555",
              }}
            >
              {selectedPolicy.description}
            </p>

            <hr />

            {/* POLICY CONTENT */}

            <h3
              style={{
                color: "#123f8c",
                marginTop: "20px",
              }}
            >
              Policy Details
            </h3>

            {selectedPolicy.content ? (

              <div
                style={{
                  whiteSpace: "pre-line",
                  lineHeight: "1.8",
                  color: "#444",
                  marginTop: "15px",
                }}
              >
                {selectedPolicy.content}
              </div>

            ) : (

              <p
                style={{
                  color: "#777",
                  marginTop: "15px",
                }}
              >
                No extracted policy content is available.
              </p>

            )}

            {/* =================================================
                PDF INFORMATION
            ================================================= */}

            {selectedPolicy.fileName && (

              <div
                style={{
                  marginTop: "25px",
                  padding: "15px",
                  background: "#f5f7fb",
                  borderRadius: "8px",
                }}
              >

                <strong>
                  Uploaded Document:
                </strong>

                <p style={{ margin: "5px 0" }}>
                  {selectedPolicy.fileName}
                </p>

              </div>

            )}

            {/* CLOSE */}

            <div
              style={{
                textAlign: "right",
                marginTop: "25px",
              }}
            >

              <button
                onClick={() => setSelectedPolicy(null)}
                style={{
                  background: "#0645ad",
                  color: "#fff",
                  border: "none",
                  padding: "11px 25px",
                  borderRadius: "7px",
                  cursor: "pointer",
                }}
              >
                Close
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}

export default Policies;
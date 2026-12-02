import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  FaFileAlt,
  FaIdCard,
  FaHome,
  FaMoneyCheckAlt,
  FaGraduationCap,
  FaCheckCircle,
  FaRobot,
  FaArrowRight,
  FaShieldAlt
} from "react-icons/fa";

import Sidebar from "../components/Sidebar";
import "../styles/Documents.css";

function Documents() {
  const navigate = useNavigate();

  const [documents, setDocuments] = useState({
    aadhaar: false,
    pan: false,
    address: false,
    passport: false,

    homeIdentity: false,
    homeAddress: false,
    homeIncome: false,
    homeBank: false,
    property: false,

    personalIdentity: false,
    personalAddress: false,
    salary: false,
    personalBank: false,

    studentId: false,
    academic: false,
    educationIdentity: false,
    coApplicant: false
  });

  const toggleDocument = (name) => {
    setDocuments((prev) => ({
      ...prev,
      [name]: !prev[name]
    }));
  };

  const totalDocuments = Object.keys(documents).length;

  const completedDocuments = Object.values(documents).filter(
    (value) => value === true
  ).length;

  const progress =
    totalDocuments === 0
      ? 0
      : Math.round((completedDocuments / totalDocuments) * 100);

  return (
    <div className="documents-page">

      {/* =========================
          SIDEBAR
      ========================= */}
      <Sidebar />


      {/* =========================
          MAIN CONTENT
      ========================= */}
      <main className="documents-main">

        {/* =========================
            HEADER
        ========================= */}
        <div className="documents-header">

          <div>
            <span className="documents-label">
              BANKING DOCUMENTS
            </span>

            <h1>
              Documents
            </h1>

            <p>
              Check the documents commonly required for
              banking services and loan applications.
            </p>
          </div>

          <div className="documents-header-icon">
            <FaFileAlt />
          </div>

        </div>


        {/* =========================
            PROGRESS CARD
        ========================= */}
        <section className="document-progress-card">

          <div className="progress-top">

            <div>
              <h2>
                Document Checklist
              </h2>

              <p>
                Keep track of the documents you have prepared.
              </p>
            </div>

            <div className="progress-percentage">
              {progress}%
            </div>

          </div>

          <div className="progress-bar-container">

            <div
              className="progress-bar"
              style={{ width: `${progress}%` }}
            ></div>

          </div>

          <div className="progress-bottom">
            {completedDocuments} of {totalDocuments} documents completed
          </div>

        </section>


        {/* =========================
            IDENTITY DOCUMENTS
        ========================= */}
        <section className="document-category">

          <div className="category-header">

            <div className="category-icon">
              <FaIdCard />
            </div>

            <div>
              <h2>
                Identity Documents
              </h2>

              <p>
                Commonly used documents for identity verification.
              </p>
            </div>

          </div>


          <div className="document-list">

            <label className="document-item">

              <input
                type="checkbox"
                checked={documents.aadhaar}
                onChange={() => toggleDocument("aadhaar")}
              />

              <span className="custom-check">
                <FaCheckCircle />
              </span>

              <div>
                <strong>
                  Aadhaar Card
                </strong>

                <small>
                  Government-issued identity proof
                </small>
              </div>

            </label>


            <label className="document-item">

              <input
                type="checkbox"
                checked={documents.pan}
                onChange={() => toggleDocument("pan")}
              />

              <span className="custom-check">
                <FaCheckCircle />
              </span>

              <div>
                <strong>
                  PAN Card
                </strong>

                <small>
                  Required for financial and tax verification
                </small>
              </div>

            </label>


            <label className="document-item">

              <input
                type="checkbox"
                checked={documents.address}
                onChange={() => toggleDocument("address")}
              />

              <span className="custom-check">
                <FaCheckCircle />
              </span>

              <div>
                <strong>
                  Address Proof
                </strong>

                <small>
                  Valid document confirming residential address
                </small>
              </div>

            </label>


            <label className="document-item">

              <input
                type="checkbox"
                checked={documents.passport}
                onChange={() => toggleDocument("passport")}
              />

              <span className="custom-check">
                <FaCheckCircle />
              </span>

              <div>
                <strong>
                  Passport / Voter ID
                </strong>

                <small>
                  Alternative identity verification document
                </small>
              </div>

            </label>

          </div>

        </section>


        {/* =========================
            HOME LOAN
        ========================= */}
        <section className="document-category">

          <div className="category-header">

            <div className="category-icon">
              <FaHome />
            </div>

            <div>
              <h2>
                Home Loan Documents
              </h2>

              <p>
                Common documents that may be requested
                during a home loan application.
              </p>
            </div>

          </div>


          <div className="document-list">

            <label className="document-item">

              <input
                type="checkbox"
                checked={documents.homeIdentity}
                onChange={() => toggleDocument("homeIdentity")}
              />

              <span className="custom-check">
                <FaCheckCircle />
              </span>

              <div>
                <strong>
                  Identity Proof
                </strong>

                <small>
                  Aadhaar, PAN or other applicable identity document
                </small>
              </div>

            </label>


            <label className="document-item">

              <input
                type="checkbox"
                checked={documents.homeAddress}
                onChange={() => toggleDocument("homeAddress")}
              />

              <span className="custom-check">
                <FaCheckCircle />
              </span>

              <div>
                <strong>
                  Address Proof
                </strong>

                <small>
                  Valid residential address document
                </small>
              </div>

            </label>


            <label className="document-item">

              <input
                type="checkbox"
                checked={documents.homeIncome}
                onChange={() => toggleDocument("homeIncome")}
              />

              <span className="custom-check">
                <FaCheckCircle />
              </span>

              <div>
                <strong>
                  Income Proof
                </strong>

                <small>
                  Salary slips or applicable income documents
                </small>
              </div>

            </label>


            <label className="document-item">

              <input
                type="checkbox"
                checked={documents.homeBank}
                onChange={() => toggleDocument("homeBank")}
              />

              <span className="custom-check">
                <FaCheckCircle />
              </span>

              <div>
                <strong>
                  Bank Statement
                </strong>

                <small>
                  Recent bank account statements
                </small>
              </div>

            </label>


            <label className="document-item">

              <input
                type="checkbox"
                checked={documents.property}
                onChange={() => toggleDocument("property")}
              />

              <span className="custom-check">
                <FaCheckCircle />
              </span>

              <div>
                <strong>
                  Property Documents
                </strong>

                <small>
                  Applicable property-related documents
                </small>
              </div>

            </label>

          </div>

        </section>


        {/* =========================
            PERSONAL LOAN
        ========================= */}
        <section className="document-category">

          <div className="category-header">

            <div className="category-icon">
              <FaMoneyCheckAlt />
            </div>

            <div>
              <h2>
                Personal Loan Documents
              </h2>

              <p>
                Common documents that may be required
                for personal loan applications.
              </p>
            </div>

          </div>


          <div className="document-list">

            <label className="document-item">

              <input
                type="checkbox"
                checked={documents.personalIdentity}
                onChange={() =>
                  toggleDocument("personalIdentity")
                }
              />

              <span className="custom-check">
                <FaCheckCircle />
              </span>

              <div>
                <strong>
                  Identity Proof
                </strong>

                <small>
                  Valid identity verification document
                </small>
              </div>

            </label>


            <label className="document-item">

              <input
                type="checkbox"
                checked={documents.personalAddress}
                onChange={() =>
                  toggleDocument("personalAddress")
                }
              />

              <span className="custom-check">
                <FaCheckCircle />
              </span>

              <div>
                <strong>
                  Address Proof
                </strong>

                <small>
                  Valid residential address document
                </small>
              </div>

            </label>


            <label className="document-item">

              <input
                type="checkbox"
                checked={documents.salary}
                onChange={() => toggleDocument("salary")}
              />

              <span className="custom-check">
                <FaCheckCircle />
              </span>

              <div>
                <strong>
                  Salary / Income Proof
                </strong>

                <small>
                  Salary slips or applicable income documents
                </small>
              </div>

            </label>


            <label className="document-item">

              <input
                type="checkbox"
                checked={documents.personalBank}
                onChange={() =>
                  toggleDocument("personalBank")
                }
              />

              <span className="custom-check">
                <FaCheckCircle />
              </span>

              <div>
                <strong>
                  Bank Statement
                </strong>

                <small>
                  Recent transaction/account statement
                </small>
              </div>

            </label>

          </div>

        </section>


        {/* =========================
            EDUCATION LOAN
        ========================= */}
        <section className="document-category">

          <div className="category-header">

            <div className="category-icon">
              <FaGraduationCap />
            </div>

            <div>
              <h2>
                Education Loan Documents
              </h2>

              <p>
                Common documents for education loan applications.
              </p>
            </div>

          </div>


          <div className="document-list">

            <label className="document-item">

              <input
                type="checkbox"
                checked={documents.studentId}
                onChange={() => toggleDocument("studentId")}
              />

              <span className="custom-check">
                <FaCheckCircle />
              </span>

              <div>
                <strong>
                  Student ID / Admission Letter
                </strong>

                <small>
                  Proof of admission or student status
                </small>
              </div>

            </label>


            <label className="document-item">

              <input
                type="checkbox"
                checked={documents.academic}
                onChange={() => toggleDocument("academic")}
              />

              <span className="custom-check">
                <FaCheckCircle />
              </span>

              <div>
                <strong>
                  Academic Documents
                </strong>

                <small>
                  Applicable marksheets and academic records
                </small>
              </div>

            </label>


            <label className="document-item">

              <input
                type="checkbox"
                checked={documents.educationIdentity}
                onChange={() =>
                  toggleDocument("educationIdentity")
                }
              />

              <span className="custom-check">
                <FaCheckCircle />
              </span>

              <div>
                <strong>
                  Identity Proof
                </strong>

                <small>
                  Applicant/student identity document
                </small>
              </div>

            </label>


            <label className="document-item">

              <input
                type="checkbox"
                checked={documents.coApplicant}
                onChange={() =>
                  toggleDocument("coApplicant")
                }
              />

              <span className="custom-check">
                <FaCheckCircle />
              </span>

              <div>
                <strong>
                  Co-applicant Documents
                </strong>

                <small>
                  Applicable income and identity documents
                </small>
              </div>

            </label>

          </div>

        </section>


        {/* =========================
            AI HELP
        ========================= */}
        <section className="document-ai-card">

          <div className="document-ai-icon">
            <FaRobot />
          </div>

          <div className="document-ai-content">

            <span>
              AI ASSISTANCE
            </span>

            <h2>
              Not sure which documents you need?
            </h2>

            <p>
              Ask our AI Banking Assistant about the
              documents required for a specific banking
              service or loan.
            </p>

          </div>

          <button
            onClick={() => navigate("/chat")}
            className="document-ai-button"
          >
            Ask AI
            <FaArrowRight />
          </button>

        </section>


        {/* =========================
            SECURITY NOTICE
        ========================= */}
        <div className="document-security">

          <FaShieldAlt />

          <div>

            <strong>
              Keep your documents secure
            </strong>

            <p>
              Do not share sensitive banking documents
              with unauthorized persons or websites.
            </p>

          </div>

        </div>


        {/* =========================
            FOOTER
        ========================= */}
        <footer className="documents-footer">
          Virtual Banking Policy Assistant
          <span>•</span>
          Secure
          <span>•</span>
          Smart
          <span>•</span>
          AI Powered
        </footer>

      </main>

    </div>
  );
}

export default Documents;
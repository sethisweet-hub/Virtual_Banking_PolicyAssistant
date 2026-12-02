import { useState } from "react";
import {
  FaFileAlt,
  FaCheckCircle,
  FaHome,
  FaGraduationCap,
  FaUser,
  FaCar,
  FaRedo,
} from "react-icons/fa";

import Sidebar from "../components/Sidebar";
import "../styles/DocumentChecklist.css";

function DocumentChecklist() {
  const [loanType, setLoanType] = useState("Home Loan");
  const [checkedDocuments, setCheckedDocuments] = useState([]);

  const documents = {
    "Home Loan": [
      "Aadhaar Card",
      "PAN Card",
      "Address Proof",
      "Income Proof",
      "Bank Statement",
      "Property Documents",
    ],

    "Education Loan": [
      "Aadhaar Card",
      "PAN Card",
      "Address Proof",
      "Academic Certificates",
      "Admission Letter",
      "Fee Structure",
      "Income Proof",
      "Bank Statement",
    ],

    "Personal Loan": [
      "Aadhaar Card",
      "PAN Card",
      "Address Proof",
      "Salary Slips",
      "Bank Statement",
      "Employment Proof",
    ],

    "Vehicle Loan": [
      "Aadhaar Card",
      "PAN Card",
      "Address Proof",
      "Income Proof",
      "Bank Statement",
      "Vehicle Quotation",
      "Driving Licence",
    ],
  };

  const loanIcons = {
    "Home Loan": <FaHome />,
    "Education Loan": <FaGraduationCap />,
    "Personal Loan": <FaUser />,
    "Vehicle Loan": <FaCar />,
  };

  const currentDocuments = documents[loanType];

  const toggleDocument = (document) => {
    setCheckedDocuments((previous) => {
      if (previous.includes(document)) {
        return previous.filter((item) => item !== document);
      }

      return [...previous, document];
    });
  };

  const changeLoanType = (type) => {
    setLoanType(type);
    setCheckedDocuments([]);
  };

  const resetChecklist = () => {
    setCheckedDocuments([]);
  };

  const completed = checkedDocuments.length;

  const total = currentDocuments.length;

  const progress =
    total === 0
      ? 0
      : Math.round((completed / total) * 100);

  return (
    <div className="checklist-layout">

      <Sidebar />

      <main className="checklist-page">

        {/* HEADER */}
        <div className="checklist-header">

          <div>
            <h1>
              <FaFileAlt /> Document Checklist
            </h1>

            <p>
              Check the documents required for your selected loan.
            </p>
          </div>

        </div>


        {/* LOAN TYPE */}
        <section className="loan-selection">

          <h2>Select Loan Type</h2>

          <div className="loan-buttons">

            {Object.keys(documents).map((type) => (

              <button
                key={type}
                className={
                  loanType === type
                    ? "loan-btn selected"
                    : "loan-btn"
                }
                onClick={() => changeLoanType(type)}
              >

                <span className="loan-icon">
                  {loanIcons[type]}
                </span>

                <span>{type}</span>

              </button>

            ))}

          </div>

        </section>


        {/* CHECKLIST CARD */}
        <section className="checklist-card">

          <div className="checklist-card-header">

            <div>

              <h2>{loanType}</h2>

              <p>
                Required Documents
              </p>

            </div>

            <div className="selected-count">

              {completed}/{total}

            </div>

          </div>


          {/* PROGRESS */}
          <div className="progress-section">

            <div className="progress-info">

              <span>
                Checklist Progress
              </span>

              <strong>
                {progress}%
              </strong>

            </div>

            <div className="progress-bar">

              <div
                className="progress-fill"
                style={{
                  width: `${progress}%`,
                }}
              />

            </div>

          </div>


          {/* DOCUMENTS */}
          <div className="documents-list">

            {currentDocuments.map(
              (document, index) => {

                const isChecked =
                  checkedDocuments.includes(
                    document
                  );

                return (

                  <div
                    className={
                      isChecked
                        ? "document-item checked"
                        : "document-item"
                    }
                    key={document}
                    onClick={() =>
                      toggleDocument(document)
                    }
                  >

                    <div className="document-number">

                      {index + 1}

                    </div>


                    <div className="document-icon">

                      {isChecked ? (
                        <FaCheckCircle />
                      ) : (
                        <FaFileAlt />
                      )}

                    </div>


                    <div className="document-details">

                      <h3>{document}</h3>

                      <p>
                        {isChecked
                          ? "Document marked as available"
                          : "Required for this loan"}
                      </p>

                    </div>


                    <div className="document-checkbox">

                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() =>
                          toggleDocument(
                            document
                          )
                        }
                        onClick={(e) =>
                          e.stopPropagation()
                        }
                      />

                    </div>

                  </div>

                );
              }
            )}

          </div>


          {/* FOOTER */}
          <div className="checklist-footer">

            <div>

              {progress === 100 ? (

                <p className="complete-message">
                  <FaCheckCircle />
                  All required documents are ready!
                </p>

              ) : (

                <p>
                  {total - completed} document(s)
                  remaining
                </p>

              )}

            </div>


            <button
              className="reset-btn"
              onClick={resetChecklist}
            >

              <FaRedo />

              Reset

            </button>

          </div>

        </section>


        {/* INFORMATION */}
        <div className="checklist-note">

          <FaFileAlt />

          <div>

            <h3>Important</h3>

            <p>
              Document requirements may vary depending
              on the bank, loan type and customer profile.
              Always verify the final requirements with
              the applicable banking policy.
            </p>

          </div>

        </div>

      </main>

    </div>
  );
}

export default DocumentChecklist;
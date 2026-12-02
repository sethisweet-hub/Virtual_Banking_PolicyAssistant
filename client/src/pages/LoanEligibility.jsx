import { useState } from "react";
import Sidebar from "../components/Sidebar";

import {
  FaMoneyCheckAlt,
  FaGraduationCap,
  FaHome,
  FaBriefcase,
  FaRupeeSign,
  FaCalendarAlt,
  FaCheckCircle,
  FaTimesCircle,
  FaArrowLeft,
} from "react-icons/fa";

import "../styles/LoanEligibility.css";

function LoanEligibility() {
  const [formData, setFormData] = useState({
    age: "",
    income: "",
    employment: "Salaried",
    existingLoan: "No",
    purpose: "Personal",
    collateral: "No",
  });

  const [result, setResult] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const checkEligibility = () => {
    const age = Number(formData.age);
    const income = Number(formData.income);

    if (!age || !income) {
      alert("Please enter your age and monthly income.");
      return;
    }

    const loans = [
      {
        name: "Personal Loan",
        icon: <FaMoneyCheckAlt />,
        minimumIncome: 25000,
        minimumAge: 21,
        purpose: "Personal",
        collateral: "No",
      },
      {
        name: "Education Loan",
        icon: <FaGraduationCap />,
        minimumIncome: 20000,
        minimumAge: 18,
        purpose: "Education",
        collateral: "No",
      },
      {
        name: "Home Loan",
        icon: <FaHome />,
        minimumIncome: 30000,
        minimumAge: 21,
        purpose: "Home",
        collateral: "Yes",
      },
    ];

    const evaluatedLoans = loans.map((loan) => {
      const ageEligible = age >= loan.minimumAge;
      const incomeEligible = income >= loan.minimumIncome;

      let purposeEligible = true;

      if (formData.purpose !== "Other") {
        purposeEligible =
          formData.purpose === loan.purpose;
      }

      let collateralEligible = true;

      if (loan.collateral === "Yes") {
        collateralEligible =
          formData.collateral === "Yes";
      }

      const existingLoanEligible =
        formData.existingLoan === "No";

      const eligible =
        ageEligible &&
        incomeEligible &&
        purposeEligible &&
        collateralEligible &&
        existingLoanEligible;

      let score = 0;

      if (ageEligible) score += 20;
      if (incomeEligible) score += 30;
      if (purposeEligible) score += 25;
      if (collateralEligible) score += 15;
      if (existingLoanEligible) score += 10;

      return {
        ...loan,
        ageEligible,
        incomeEligible,
        purposeEligible,
        collateralEligible,
        existingLoanEligible,
        eligible,
        score,
      };
    });

    const suitableLoan = [...evaluatedLoans]
      .filter((loan) => loan.eligible)
      .sort((a, b) => b.score - a.score)[0];

    setResult({
      loans: evaluatedLoans,
      suitableLoan,
    });
  };

  return (
    <div className="dashboard">

      <Sidebar />

      <div className="loan-page">

        {/* =========================
            HEADER
        ========================= */}

        <div className="loan-header">

          <button
            className="back-button"
            onClick={() => {
              window.location.href = "/dashboard";
            }}
          >
            <FaArrowLeft />
            Dashboard
          </button>

          <h1>
            Loan Eligibility Assistant
          </h1>

          <p>
            Tell us about yourself and compare
            available loan options.
          </p>

        </div>

        {/* =========================
            FORM
        ========================= */}

        <div className="loan-form-card">

          <div className="form-title">

            <h2>
              Your Financial Profile
            </h2>

            <p>
              Enter your information to find
              suitable banking products.
            </p>

          </div>

          <div className="loan-form-grid">

            {/* AGE */}

            <div className="loan-input">

              <label>
                <FaCalendarAlt />
                Age
              </label>

              <input
                type="number"
                name="age"
                placeholder="Enter your age"
                value={formData.age}
                onChange={handleChange}
                min="18"
              />

            </div>

            {/* INCOME */}

            <div className="loan-input">

              <label>
                <FaRupeeSign />
                Monthly Income
              </label>

              <input
                type="number"
                name="income"
                placeholder="Example: 35000"
                value={formData.income}
                onChange={handleChange}
                min="0"
              />

            </div>

            {/* EMPLOYMENT */}

            <div className="loan-input">

              <label>
                <FaBriefcase />
                Employment Type
              </label>

              <select
                name="employment"
                value={formData.employment}
                onChange={handleChange}
              >
                <option value="Salaried">
                  Salaried
                </option>

                <option value="Self Employed">
                  Self Employed
                </option>

                <option value="Business">
                  Business Owner
                </option>

                <option value="Student">
                  Student
                </option>
              </select>

            </div>

            {/* EXISTING LOAN */}

            <div className="loan-input">

              <label>
                Existing Loan
              </label>

              <select
                name="existingLoan"
                value={formData.existingLoan}
                onChange={handleChange}
              >
                <option value="No">
                  No
                </option>

                <option value="Yes">
                  Yes
                </option>
              </select>

            </div>

            {/* PURPOSE */}

            <div className="loan-input">

              <label>
                Loan Purpose
              </label>

              <select
                name="purpose"
                value={formData.purpose}
                onChange={handleChange}
              >
                <option value="Personal">
                  Personal
                </option>

                <option value="Education">
                  Education
                </option>

                <option value="Home">
                  Home
                </option>

                <option value="Other">
                  Other
                </option>
              </select>

            </div>

            {/* COLLATERAL */}

            <div className="loan-input">

              <label>
                Collateral Available
              </label>

              <select
                name="collateral"
                value={formData.collateral}
                onChange={handleChange}
              >
                <option value="No">
                  No
                </option>

                <option value="Yes">
                  Yes
                </option>
              </select>

            </div>

          </div>

          <button
            className="check-loan-button"
            onClick={checkEligibility}
          >
            Compare Loan Options
          </button>

        </div>

        {/* =========================
            RESULT
        ========================= */}

        {result && (
          <div className="loan-results">

            {result.suitableLoan ? (
              <div className="best-loan">

                <div className="best-loan-icon">
                  {result.suitableLoan.icon}
                </div>

                <div>

                  <span>
                    Recommended Loan
                  </span>

                  <h2>
                    {result.suitableLoan.name}
                  </h2>

                  <p>
                    Based on the information you
                    provided, this loan currently
                    matches the selected requirements.
                  </p>

                </div>

              </div>
            ) : (
              <div className="no-loan">

                <FaTimesCircle />

                <div>

                  <h2>
                    No loan currently matches
                  </h2>

                  <p>
                    Based on the information provided,
                    none of the available loan products
                    satisfy all selected requirements.
                  </p>

                </div>

              </div>
            )}

            {/* =========================
                COMPARISON TABLE
            ========================= */}

            <div className="comparison-card">

              <div className="comparison-header">

                <div>
                  <h2>
                    Loan Comparison
                  </h2>

                  <p>
                    Compare your profile with
                    the available requirements.
                  </p>
                </div>

              </div>

              <div className="table-wrapper">

                <table>

                  <thead>

                    <tr>
                      <th>
                        Requirement
                      </th>

                      {result.loans.map((loan) => (
                        <th key={loan.name}>
                          {loan.name}
                        </th>
                      ))}
                    </tr>

                  </thead>

                  <tbody>

                    <tr>
                      <td>
                        Minimum Income
                      </td>

                      {result.loans.map((loan) => (
                        <td key={loan.name}>
                          ₹
                          {loan.minimumIncome.toLocaleString(
                            "en-IN"
                          )}
                        </td>
                      ))}

                    </tr>

                    <tr>
                      <td>
                        Your Income
                      </td>

                      {result.loans.map((loan) => (
                        <td key={loan.name}>
                          {loan.incomeEligible ? (
                            <span className="eligible">
                              <FaCheckCircle />
                              Eligible
                            </span>
                          ) : (
                            <span className="not-eligible">
                              <FaTimesCircle />
                              Not Eligible
                            </span>
                          )}
                        </td>
                      ))}

                    </tr>

                    <tr>
                      <td>
                        Minimum Age
                      </td>

                      {result.loans.map((loan) => (
                        <td key={loan.name}>
                          {loan.minimumAge}+
                        </td>
                      ))}

                    </tr>

                    <tr>
                      <td>
                        Your Age
                      </td>

                      {result.loans.map((loan) => (
                        <td key={loan.name}>
                          {loan.ageEligible ? (
                            <span className="eligible">
                              <FaCheckCircle />
                              Eligible
                            </span>
                          ) : (
                            <span className="not-eligible">
                              <FaTimesCircle />
                              Not Eligible
                            </span>
                          )}
                        </td>
                      ))}

                    </tr>

                    <tr>
                      <td>
                        Purpose
                      </td>

                      {result.loans.map((loan) => (
                        <td key={loan.name}>
                          {loan.purpose}
                        </td>
                      ))}

                    </tr>

                    <tr>
                      <td>
                        Collateral
                      </td>

                      {result.loans.map((loan) => (
                        <td key={loan.name}>
                          {loan.collateral}
                        </td>
                      ))}

                    </tr>

                    <tr>
                      <td>
                        Final Result
                      </td>

                      {result.loans.map((loan) => (
                        <td key={loan.name}>

                          {loan.eligible ? (
                            <span className="eligible">
                              <FaCheckCircle />
                              Eligible
                            </span>
                          ) : (
                            <span className="not-eligible">
                              <FaTimesCircle />
                              Not Eligible
                            </span>
                          )}

                        </td>
                      ))}

                    </tr>

                  </tbody>

                </table>

              </div>

            </div>

          </div>
        )}

      </div>

    </div>
  );
}

export default LoanEligibility;

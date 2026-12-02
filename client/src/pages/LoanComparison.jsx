import { useState } from "react";
import {
  FaBalanceScale,
  FaHome,
  FaGraduationCap,
  FaCar,
  FaUser,
  FaCheckCircle,
  FaRupeeSign,
} from "react-icons/fa";

import Sidebar from "../components/Sidebar";
import "../styles/LoanComparison.css";

function LoanComparison() {
  const [loanAmount, setLoanAmount] = useState(1000000);
  const [selectedLoans, setSelectedLoans] = useState([
    "Home Loan",
    "Personal Loan",
  ]);

  const loans = [
    {
      name: "Home Loan",
      icon: <FaHome />,
      interest: 8.5,
      tenure: 20,
      description: "Suitable for purchasing or constructing a home.",
      processing: "0.50% - 1.00%",
      features: [
        "Long repayment period",
        "Lower interest rate",
        "Suitable for property purchase",
      ],
    },
    {
      name: "Personal Loan",
      icon: <FaUser />,
      interest: 11,
      tenure: 5,
      description: "Suitable for personal financial requirements.",
      processing: "1.00% - 2.50%",
      features: [
        "No collateral generally required",
        "Quick processing",
        "Flexible usage",
      ],
    },
    {
      name: "Education Loan",
      icon: <FaGraduationCap />,
      interest: 9,
      tenure: 10,
      description: "Designed to support higher education expenses.",
      processing: "0% - 1.00%",
      features: [
        "Education-focused financing",
        "Long repayment period",
        "Moratorium may be available",
      ],
    },
    {
      name: "Vehicle Loan",
      icon: <FaCar />,
      interest: 9.5,
      tenure: 7,
      description: "Suitable for purchasing a new or used vehicle.",
      processing: "0.50% - 1.00%",
      features: [
        "Vehicle purchase financing",
        "Medium repayment period",
        "Competitive interest rates",
      ],
    },
  ];

  // ============================
  // EMI CALCULATION
  // ============================
  const calculateEMI = (amount, annualRate, years) => {
    const monthlyRate = annualRate / 12 / 100;
    const months = years * 12;

    if (monthlyRate === 0) {
      return amount / months;
    }

    const emi =
      (amount *
        monthlyRate *
        Math.pow(1 + monthlyRate, months)) /
      (Math.pow(1 + monthlyRate, months) - 1);

    return emi;
  };

  const formatMoney = (value) => {
    return new Intl.NumberFormat("en-IN", {
      maximumFractionDigits: 0,
    }).format(value);
  };

  // ============================
  // SELECT / REMOVE LOAN
  // ============================
  const toggleLoan = (loanName) => {
    setSelectedLoans((previous) => {
      if (previous.includes(loanName)) {
        return previous.filter((name) => name !== loanName);
      }

      if (previous.length >= 3) {
        alert("You can compare maximum 3 loans at a time.");
        return previous;
      }

      return [...previous, loanName];
    });
  };

  const comparisonLoans = loans.filter((loan) =>
    selectedLoans.includes(loan.name)
  );

  // ============================
  // FIND BEST OPTIONS
  // ============================
  const bestEMILoan =
    comparisonLoans.length > 0
      ? comparisonLoans.reduce((best, current) => {
          const bestEMI = calculateEMI(
            loanAmount,
            best.interest,
            best.tenure
          );

          const currentEMI = calculateEMI(
            loanAmount,
            current.interest,
            current.tenure
          );

          return currentEMI < bestEMI ? current : best;
        })
      : null;

  const bestInterestLoan =
    comparisonLoans.length > 0
      ? comparisonLoans.reduce((best, current) =>
          current.interest < best.interest ? current : best
        )
      : null;

  return (
    <div className="loan-comparison-layout">
      <Sidebar />

      <main className="loan-comparison-page">

        {/* ============================
            HEADER
        ============================ */}
        <div className="loan-page-header">
          <div className="loan-header-icon">
            <FaBalanceScale />
          </div>

          <div>
            <h1>Loan Comparison</h1>
            <p>
              Compare different loan options and choose the one
              that suits your needs.
            </p>
          </div>
        </div>

        {/* ============================
            LOAN AMOUNT
        ============================ */}
        <section className="loan-amount-card">

          <div>
            <h2>Loan Amount</h2>
            <p>Enter the amount you want to compare.</p>
          </div>

          <div className="amount-input-wrapper">
            <FaRupeeSign />

            <input
              type="number"
              min="10000"
              value={loanAmount}
              onChange={(e) =>
                setLoanAmount(Number(e.target.value))
              }
            />
          </div>

        </section>

        {/* ============================
            SELECT LOANS
        ============================ */}
        <section className="select-loans-section">

          <div className="section-heading">
            <div>
              <h2>Select Loans to Compare</h2>
              <p>
                Select up to 3 loan types.
              </p>
            </div>

            <span>
              {selectedLoans.length}/3 Selected
            </span>
          </div>

          <div className="loan-selection-grid">

            {loans.map((loan) => {

              const selected =
                selectedLoans.includes(loan.name);

              return (
                <button
                  key={loan.name}
                  className={`loan-select-card ${
                    selected ? "selected" : ""
                  }`}
                  onClick={() =>
                    toggleLoan(loan.name)
                  }
                >

                  <div className="loan-icon">
                    {loan.icon}
                  </div>

                  <div className="loan-select-content">
                    <h3>{loan.name}</h3>

                    <p>{loan.description}</p>

                    <strong>
                      {loan.interest}% p.a.
                    </strong>
                  </div>

                  {selected && (
                    <FaCheckCircle className="selected-check" />
                  )}

                </button>
              );
            })}

          </div>

        </section>

        {/* ============================
            COMPARISON
        ============================ */}
        {comparisonLoans.length > 0 && (

          <section className="comparison-section">

            <div className="section-heading">
              <div>
                <h2>Comparison Result</h2>
                <p>
                  Based on loan amount of ₹
                  {formatMoney(loanAmount)}
                </p>
              </div>
            </div>

            <div className="comparison-table-wrapper">

              <table className="comparison-table">

                <thead>
                  <tr>

                    <th>Feature</th>

                    {comparisonLoans.map((loan) => (
                      <th key={loan.name}>
                        <div className="table-loan-title">
                          <span>{loan.icon}</span>
                          {loan.name}
                        </div>
                      </th>
                    ))}

                  </tr>
                </thead>

                <tbody>

                  <tr>
                    <td>Interest Rate</td>

                    {comparisonLoans.map((loan) => (
                      <td key={loan.name}>
                        <strong>
                          {loan.interest}% p.a.
                        </strong>
                      </td>
                    ))}

                  </tr>

                  <tr>
                    <td>Tenure</td>

                    {comparisonLoans.map((loan) => (
                      <td key={loan.name}>
                        {loan.tenure} years
                      </td>
                    ))}

                  </tr>

                  <tr>
                    <td>Monthly EMI</td>

                    {comparisonLoans.map((loan) => {

                      const emi = calculateEMI(
                        loanAmount,
                        loan.interest,
                        loan.tenure
                      );

                      return (
                        <td key={loan.name}>
                          <strong className="emi-value">
                            ₹{formatMoney(emi)}
                          </strong>
                        </td>
                      );
                    })}

                  </tr>

                  <tr>
                    <td>Total Repayment</td>

                    {comparisonLoans.map((loan) => {

                      const emi = calculateEMI(
                        loanAmount,
                        loan.interest,
                        loan.tenure
                      );

                      const total =
                        emi * loan.tenure * 12;

                      return (
                        <td key={loan.name}>
                          ₹{formatMoney(total)}
                        </td>
                      );
                    })}

                  </tr>

                  <tr>
                    <td>Total Interest</td>

                    {comparisonLoans.map((loan) => {

                      const emi = calculateEMI(
                        loanAmount,
                        loan.interest,
                        loan.tenure
                      );

                      const total =
                        emi * loan.tenure * 12;

                      const interest =
                        total - loanAmount;

                      return (
                        <td key={loan.name}>
                          ₹{formatMoney(interest)}
                        </td>
                      );
                    })}

                  </tr>

                  <tr>
                    <td>Processing Fee</td>

                    {comparisonLoans.map((loan) => (
                      <td key={loan.name}>
                        {loan.processing}
                      </td>
                    ))}

                  </tr>

                </tbody>

              </table>

            </div>

          </section>
        )}

        {/* ============================
            RECOMMENDATION
        ============================ */}
        {comparisonLoans.length >= 2 && (

          <section className="recommendation-section">

            <div className="recommendation-header">
              <FaCheckCircle />
              <div>
                <h2>Quick Recommendation</h2>
                <p>
                  Based on the selected loan options.
                </p>
              </div>
            </div>

            <div className="recommendation-grid">

              <div className="recommendation-card">

                <span>Lowest Monthly EMI</span>

                <h3>
                  {bestEMILoan.name}
                </h3>

                <p>
                  EMI: ₹
                  {formatMoney(
                    calculateEMI(
                      loanAmount,
                      bestEMILoan.interest,
                      bestEMILoan.tenure
                    )
                  )}
                </p>

              </div>

              <div className="recommendation-card">

                <span>Lowest Interest Rate</span>

                <h3>
                  {bestInterestLoan.name}
                </h3>

                <p>
                  {bestInterestLoan.interest}% per annum
                </p>

              </div>

            </div>

            <div className="recommendation-note">
              <strong>Note:</strong> The comparison uses
              illustrative interest rates and tenure values.
              Actual rates, fees and eligibility depend on the
              bank and applicable policy.
            </div>

          </section>
        )}

      </main>
    </div>
  );
}

export default LoanComparison;
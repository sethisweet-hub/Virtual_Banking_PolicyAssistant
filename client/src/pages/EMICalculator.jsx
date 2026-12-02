import { useState } from "react";
import Sidebar from "../components/Sidebar";
import "../styles/EMICalculator.css";

function EMICalculator() {
  const [loanAmount, setLoanAmount] = useState("");
  const [interestRate, setInterestRate] = useState("");
  const [loanTenure, setLoanTenure] = useState("");

  const [emi, setEmi] = useState(null);
  const [totalInterest, setTotalInterest] = useState(null);
  const [totalPayment, setTotalPayment] = useState(null);

  // ==============================
  // Calculate EMI
  // ==============================
  const calculateEMI = () => {
    const P = Number(loanAmount);
    const annualRate = Number(interestRate);
    const years = Number(loanTenure);

    if (!P || !annualRate || !years) {
      alert("Please enter all details.");
      return;
    }

    if (P <= 0 || annualRate <= 0 || years <= 0) {
      alert("Please enter valid positive values.");
      return;
    }

    const monthlyRate = annualRate / 12 / 100;
    const numberOfMonths = years * 12;

    const calculatedEMI =
      (P *
        monthlyRate *
        Math.pow(1 + monthlyRate, numberOfMonths)) /
      (Math.pow(1 + monthlyRate, numberOfMonths) - 1);

    const calculatedTotalPayment =
      calculatedEMI * numberOfMonths;

    const calculatedInterest =
      calculatedTotalPayment - P;

    setEmi(calculatedEMI);
    setTotalInterest(calculatedInterest);
    setTotalPayment(calculatedTotalPayment);
  };

  // ==============================
  // Reset
  // ==============================
  const resetCalculator = () => {
    setLoanAmount("");
    setInterestRate("");
    setLoanTenure("");

    setEmi(null);
    setTotalInterest(null);
    setTotalPayment(null);
  };

  // ==============================
  // Format Currency
  // ==============================
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="emi-layout">

      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <main className="emi-page">

        {/* Header */}
        <div className="emi-header">
          <div>
            <h1>🧮 EMI Calculator</h1>

            <p>
              Calculate your monthly loan EMI, total interest
              and total repayment amount.
            </p>
          </div>
        </div>

        {/* Calculator */}
        <div className="emi-container">

          {/* Input Card */}
          <div className="emi-card">

            <h2>Loan Details</h2>

            {/* Loan Amount */}
            <div className="emi-field">

              <label htmlFor="loanAmount">
                Loan Amount (₹)
              </label>

              <input
                id="loanAmount"
                name="loanAmount"
                type="number"
                placeholder="Example: 500000"
                value={loanAmount}
                onChange={(e) =>
                  setLoanAmount(e.target.value)
                }
                min="0"
              />

            </div>

            {/* Interest Rate */}
            <div className="emi-field">

              <label htmlFor="interestRate">
                Annual Interest Rate (%)
              </label>

              <input
                id="interestRate"
                name="interestRate"
                type="number"
                step="0.01"
                placeholder="Example: 8.5"
                value={interestRate}
                onChange={(e) =>
                  setInterestRate(e.target.value)
                }
                min="0"
              />

            </div>

            {/* Tenure */}
            <div className="emi-field">

              <label htmlFor="loanTenure">
                Loan Tenure (Years)
              </label>

              <input
                id="loanTenure"
                name="loanTenure"
                type="number"
                placeholder="Example: 5"
                value={loanTenure}
                onChange={(e) =>
                  setLoanTenure(e.target.value)
                }
                min="1"
              />

            </div>

            {/* Buttons */}
            <div className="emi-buttons">

              <button
                className="calculate-btn"
                onClick={calculateEMI}
              >
                Calculate EMI
              </button>

              <button
                className="reset-btn"
                onClick={resetCalculator}
              >
                Reset
              </button>

            </div>

          </div>

          {/* Result Card */}
          <div className="emi-result-card">

            <h2>Calculation Result</h2>

            {emi !== null ? (
              <>

                <div className="emi-main-result">

                  <span>Monthly EMI</span>

                  <strong>
                    {formatCurrency(emi)}
                  </strong>

                </div>

                <div className="emi-result-row">

                  <span>Loan Amount</span>

                  <strong>
                    {formatCurrency(
                      Number(loanAmount)
                    )}
                  </strong>

                </div>

                <div className="emi-result-row">

                  <span>Total Interest</span>

                  <strong>
                    {formatCurrency(
                      totalInterest
                    )}
                  </strong>

                </div>

                <div className="emi-result-row">

                  <span>Total Payment</span>

                  <strong>
                    {formatCurrency(
                      totalPayment
                    )}
                  </strong>

                </div>

                <div className="emi-info">

                  <p>
                    💡 Your EMI includes both principal
                    and interest components.
                  </p>

                </div>

              </>
            ) : (

              <div className="emi-empty">

                <div className="emi-empty-icon">
                  🧮
                </div>

                <h3>
                  Calculate Your EMI
                </h3>

                <p>
                  Enter your loan amount, interest rate
                  and tenure to see the calculation.
                </p>

              </div>

            )}

          </div>

        </div>

        {/* Information Section */}
        <div className="emi-info-section">

          <h2>What is EMI?</h2>

          <p>
            EMI stands for <strong>Equated Monthly
            Instalment</strong>. It is the fixed amount
            a borrower generally pays every month towards
            a loan.
          </p>

          <div className="emi-points">

            <div>
              <span>✓</span>
              Monthly repayment amount
            </div>

            <div>
              <span>✓</span>
              Includes principal and interest
            </div>

            <div>
              <span>✓</span>
              Depends on loan amount, interest rate and tenure
            </div>

          </div>

        </div>

      </main>

    </div>
  );
}

export default EMICalculator;
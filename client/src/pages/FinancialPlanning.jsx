import { Link } from "react-router-dom";
import {
  FaChartLine,
  FaArrowLeft,
  FaCheckCircle
} from "react-icons/fa";

import "../styles/BankingService.css";

function FinancialPlanning() {
  return (
    <div className="service-page">

      <div className="service-header">

        <Link to="/dashboard" className="back-btn">
          <FaArrowLeft /> Back to Dashboard
        </Link>

        <div className="service-icon">
          <FaChartLine />
        </div>

        <h1>Financial Planning</h1>

        <p>
          Understand financial products, banking policies and
          responsible financial planning.
        </p>

      </div>

      <div className="service-content">

        <div className="service-card">

          <h2>Financial Planning</h2>

          <p>
            Financial planning helps customers organize their income,
            expenses, savings and financial goals.
          </p>

        </div>

        <div className="service-card">

          <h2>Key Areas</h2>

          <div className="check-item">
            <FaCheckCircle />
            <span>Budget and expense management</span>
          </div>

          <div className="check-item">
            <FaCheckCircle />
            <span>Emergency savings</span>
          </div>

          <div className="check-item">
            <FaCheckCircle />
            <span>Loan and credit management</span>
          </div>

          <div className="check-item">
            <FaCheckCircle />
            <span>Long-term savings goals</span>
          </div>

        </div>

        <div className="service-card">

          <h2>Useful Banking Products</h2>

          <ul>
            <li>Savings accounts</li>
            <li>Fixed deposits</li>
            <li>Recurring deposits</li>
            <li>Loans</li>
            <li>Insurance and other financial products</li>
          </ul>

        </div>

        <div className="service-ai-box">

          <h3>Ask the AI Assistant</h3>

          <p>
            Get simple explanations of banking policies and financial
            products.
          </p>

          <Link to="/chat" className="ai-btn">
            Ask AI Assistant
          </Link>

        </div>

      </div>
    </div>
  );
}

export default FinancialPlanning;
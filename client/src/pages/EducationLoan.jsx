import { Link } from "react-router-dom";
import {
  FaGraduationCap,
  FaArrowLeft,
  FaCheckCircle
} from "react-icons/fa";

import "../styles/BankingService.css";

function EducationLoan() {
  return (
    <div className="service-page">

      <div className="service-header">

        <Link to="/dashboard" className="back-btn">
          <FaArrowLeft /> Back to Dashboard
        </Link>

        <div className="service-icon">
          <FaGraduationCap />
        </div>

        <h1>Education Loan</h1>

        <p>
          Find education loan policies, eligibility requirements and
          important documents.
        </p>

      </div>

      <div className="service-content">

        <div className="service-card">
          <h2>Education Loan Overview</h2>

          <p>
            Education loans can help students finance eligible higher
            education courses and related educational expenses.
          </p>
        </div>

        <div className="service-card">

          <h2>Eligibility</h2>

          <div className="check-item">
            <FaCheckCircle />
            <span>Student should be admitted to an eligible course.</span>
          </div>

          <div className="check-item">
            <FaCheckCircle />
            <span>Institution and course requirements may apply.</span>
          </div>

          <div className="check-item">
            <FaCheckCircle />
            <span>Academic documents may be required.</span>
          </div>

          <div className="check-item">
            <FaCheckCircle />
            <span>Co-applicant requirements may apply depending on the loan.</span>
          </div>

        </div>

        <div className="service-card">

          <h2>Common Documents</h2>

          <ul>
            <li>Student identity proof</li>
            <li>Admission letter</li>
            <li>Academic certificates</li>
            <li>Fee structure</li>
            <li>Income proof of co-applicant, if applicable</li>
          </ul>

        </div>

        <div className="service-ai-box">

          <h3>Have a question?</h3>

          <p>
            Ask the AI Banking Assistant about education loan policies,
            eligibility and documents.
          </p>

          <Link to="/chat" className="ai-btn">
            Ask AI Assistant
          </Link>

        </div>

      </div>
    </div>
  );
}

export default EducationLoan;
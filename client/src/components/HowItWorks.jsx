import {
  FaUserPlus,
  FaSignInAlt,
  FaComments,
  FaRobot
} from "react-icons/fa";

import "../styles/HowItWorks.css";

function HowItWorks() {
  return (
    <section className="how-it-works" id="how">

      <div className="section-title">
        <h2>How It Works</h2>
        <p>
          Get banking policy answers in just four simple steps.
        </p>
      </div>

      <div className="steps">

        <div className="step-card">
          <div className="step-number">1</div>
          <FaUserPlus />
          <h3>Create Account</h3>
          <p>
            Register yourself securely with your email and password.
          </p>
        </div>

        <div className="arrow">➜</div>

        <div className="step-card">
          <div className="step-number">2</div>
          <FaSignInAlt />
          <h3>Login</h3>
          <p>
            Login using your credentials and access the AI assistant.
          </p>
        </div>

        <div className="arrow">➜</div>

        <div className="step-card">
          <div className="step-number">3</div>
          <FaComments />
          <h3>Ask Questions</h3>
          <p>
            Type any banking policy question in natural language.
          </p>
        </div>

        <div className="arrow">➜</div>

        <div className="step-card">
          <div className="step-number">4</div>
          <FaRobot />
          <h3>Get AI Answer</h3>
          <p>
            Receive accurate and quick responses powered by Artificial Intelligence.
          </p>
        </div>

      </div>

    </section>
  );
}

export default HowItWorks;
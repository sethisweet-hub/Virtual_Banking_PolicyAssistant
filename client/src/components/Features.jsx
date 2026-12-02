import {
  FaRobot,
  FaUniversity,
  FaShieldAlt,
  FaBolt,
  FaSearch,
  FaHeadset,
} from "react-icons/fa";

import "../styles/Features.css";

function Features() {
  return (
    <section className="features" id="features">

      <div className="section-title">
        <h2>Why Choose Our Platform?</h2>
        <p>
          Everything you need to understand banking policies quickly,
          accurately, and securely.
        </p>
      </div>

      <div className="feature-grid">

        <div className="feature-card">
          <FaRobot />
          <h3>AI Assistant</h3>
          <p>
            Ask banking questions naturally and receive intelligent responses.
          </p>
        </div>

        <div className="feature-card">
          <FaUniversity />
          <h3>Banking Policies</h3>
          <p>
            Access RBI guidelines, loan rules, KYC, deposits and more.
          </p>
        </div>

        <div className="feature-card">
          <FaShieldAlt />
          <h3>Secure Platform</h3>
          <p>
            User authentication with protected access for secure interactions.
          </p>
        </div>

        <div className="feature-card">
          <FaBolt />
          <h3>Instant Answers</h3>
          <p>
            AI provides quick and reliable policy information within seconds.
          </p>
        </div>

        <div className="feature-card">
          <FaSearch />
          <h3>Smart Search</h3>
          <p>
            Easily find banking rules and frequently asked questions.
          </p>
        </div>

        <div className="feature-card">
          <FaHeadset />
          <h3>24/7 Support</h3>
          <p>
            Access banking policy guidance anytime through the AI assistant.
          </p>
        </div>

      </div>

    </section>
  );
}

export default Features;
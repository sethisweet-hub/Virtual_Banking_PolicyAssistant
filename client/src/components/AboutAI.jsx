import {
  FaRobot,
  FaCheckCircle,
  FaLock,
  FaBolt
} from "react-icons/fa";

import "../styles/AboutAI.css";

function AboutAI() {
  return (
    <section className="about-ai">

      <div className="about-left">

        <span className="about-tag">
          Artificial Intelligence
        </span>

        <h2>
          Smarter Banking Assistance with AI
        </h2>

        <p>
          Our Virtual Banking Policy Assistant helps customers understand
          banking policies through Artificial Intelligence. Instead of
          searching lengthy documents, simply ask your question and receive
          an accurate response within seconds.
        </p>

        <div className="about-list">

          <div>
            <FaCheckCircle />
            <span>Instant Banking Policy Answers</span>
          </div>

          <div>
            <FaLock />
            <span>Secure Authentication</span>
          </div>

          <div>
            <FaBolt />
            <span>Fast & Reliable Responses</span>
          </div>

        </div>

      </div>

      <div className="about-right">

        <div className="ai-card">

          <FaRobot />

          <h3>AI Banking Assistant</h3>

          <p>
            Available 24×7 to answer questions about loans, KYC,
            savings accounts, deposits, credit cards and banking
            regulations.
          </p>

        </div>

      </div>

    </section>
  );
}

export default AboutAI;
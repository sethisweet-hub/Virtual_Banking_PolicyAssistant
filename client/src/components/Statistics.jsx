import {
  FaUsers,
  FaFileAlt,
  FaRobot,
  FaUniversity
} from "react-icons/fa";

import "../styles/Statistics.css";

function Statistics() {
  return (
    <section className="statistics">

      <div className="stat-card">
        <FaUsers />
        <h2>10K+</h2>
        <p>Registered Users</p>
      </div>

      <div className="stat-card">
        <FaFileAlt />
        <h2>500+</h2>
        <p>Banking Policies</p>
      </div>

      <div className="stat-card">
        <FaRobot />
        <h2>24/7</h2>
        <p>AI Support</p>
      </div>

      <div className="stat-card">
        <FaUniversity />
        <h2>99%</h2>
        <p>Answer Accuracy</p>
      </div>

    </section>
  );
}

export default Statistics;
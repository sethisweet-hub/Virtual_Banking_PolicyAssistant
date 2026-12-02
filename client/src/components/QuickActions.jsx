import { Link } from "react-router-dom";
import { FaRobot, FaFileAlt, FaUserEdit } from "react-icons/fa";
import "../styles/QuickActions.css";

function QuickActions() {
  return (
    <div className="quick-actions">

      <h2>Quick Actions</h2>

      <div className="action-buttons">

        <Link to="/chat" className="action-card">
          <FaRobot />
          <h3>Start AI Chat</h3>
          <p>Ask banking policy questions instantly.</p>
        </Link>

        <Link to="/policies" className="action-card">
          <FaFileAlt />
          <h3>View Policies</h3>
          <p>Browse all available banking policies.</p>
        </Link>

        <Link to="/profile" className="action-card">
          <FaUserEdit />
          <h3>My Profile</h3>
          <p>Update your profile information.</p>
        </Link>

      </div>

    </div>
  );
}

export default QuickActions;
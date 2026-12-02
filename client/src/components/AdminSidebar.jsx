
import { Link, useLocation } from "react-router-dom";
import {
  FaTachometerAlt,
  FaFileAlt,
  FaUsers,
  FaComments,
  FaChartBar,
  FaClipboardList,
  FaBell,
  FaSignOutAlt,
  FaUniversity,
  FaMoneyCheckAlt,
  FaQuestionCircle,
} from "react-icons/fa";

import "../styles/AdminSidebar.css";

function AdminSidebar() {
  const location = useLocation();

  const menu = [
    {
      name: "Dashboard",
      path: "/admin/dashboard",
      icon: <FaTachometerAlt />,
    },
    {
      name: "Policies",
      path: "/admin/policies",
      icon: <FaFileAlt />,
    },
    {
      name: "Users",
      path: "/admin/users",
      icon: <FaUsers />,
    },
    {
      name: "Loan Applications",
      path: "/admin/loan-applications",
      icon: <FaMoneyCheckAlt />,
    },
    {
      name: "Chats",
      path: "/admin/chats",
      icon: <FaComments />,
    },
    {
      name: "Unanswered Questions",
      path: "/admin/unanswered",
      icon: <FaQuestionCircle />,
    },
    {
      name: "Analytics",
      path: "/admin/analytics",
      icon: <FaChartBar />,
    },
    {
      name: "Reports",
      path: "/admin/reports",
      icon: <FaClipboardList />,
    },
    {
      name: "Notifications",
      path: "/admin/notifications",
      icon: <FaBell />,
    },
  ];

  const logout = () => {
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  return (
    <div className="admin-sidebar">
      <div className="admin-logo">
        <FaUniversity />

        <div>
          <h2>Bank Admin</h2>
          <p>Virtual Banking Assistant</p>
        </div>
      </div>

      <div className="admin-menu">
        {menu.map((item) => (
          <Link
            key={item.name}
            to={item.path}
            className={
              location.pathname === item.path
                ? "admin-link active"
                : "admin-link"
            }
          >
            {item.icon}
            <span>{item.name}</span>
          </Link>
        ))}
      </div>

      <button className="logout-btn" onClick={logout}>
        <FaSignOutAlt />
        Logout
      </button>
    </div>
  );
}

export default AdminSidebar;
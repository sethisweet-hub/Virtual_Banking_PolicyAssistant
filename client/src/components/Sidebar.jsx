import {
  FaHome,
  FaRobot,
  FaUniversity,
  FaHistory,
  FaUser,
  FaCog,
  FaSignOutAlt,
  FaCalculator,
  FaBalanceScale,
  FaClipboardList,
  FaMoneyCheckAlt,
  FaFolderOpen,
} from "react-icons/fa";

import {
  Link,
  useNavigate,
  useLocation,
} from "react-router-dom";

import "../styles/Sidebar.css";

function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  // ==========================
  // LOGOUT
  // ==========================
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login");
  };

  // ==========================
  // MENU ITEMS
  // ==========================
  const menuItems = [
    {
      path: "/dashboard",
      icon: <FaHome />,
      label: "Dashboard",
    },
    {
      path: "/chat",
      icon: <FaRobot />,
      label: "AI Assistant",
    },
    {
      path: "/policies",
      icon: <FaUniversity />,
      label: "Policies",
    },
    {
      path: "/history",
      icon: <FaHistory />,
      label: "Chat History",
    },
    {
      path: "/profile",
      icon: <FaUser />,
      label: "Profile",
    },
    {
      path: "/emi-calculator",
      icon: <FaCalculator />,
      label: "EMI Calculator",
    },
    {
      path: "/loan-comparison",
      icon: <FaBalanceScale />,
      label: "Loan Comparison",
    },
    {
      path: "/document-checklist",
      icon: <FaClipboardList />,
      label: "Document Checklist",
    },

    // ==========================
    // LOAN APPLICATION
    // ==========================
    {
      path: "/loan-application",
      icon: <FaMoneyCheckAlt />,
      label: "Apply for Loan",
    },
    {
      path: "/loan-applications",
      icon: <FaFolderOpen />,
      label: "My Applications",
    },

    {
      path: "/settings",
      icon: <FaCog />,
      label: "Settings",
    },
  ];

  return (
    <aside className="sidebar">

      {/* ==========================
          LOGO
      ========================== */}
      <div className="sidebar-logo">
        <FaUniversity className="logo-icon" />

        <h2>Virtual Banking</h2>
      </div>


      {/* ==========================
          MENU
      ========================== */}
      <ul className="sidebar-menu">

        {menuItems.map((item) => (

          <li key={item.path}>

            <Link
              to={item.path}
              className={
                location.pathname === item.path
                  ? "active"
                  : ""
              }
            >

              <span className="sidebar-icon">
                {item.icon}
              </span>

              <span className="sidebar-text">
                {item.label}
              </span>

            </Link>

          </li>

        ))}

      </ul>


      {/* ==========================
          LOGOUT
      ========================== */}
      <div className="sidebar-bottom">

        <button
          className="logout-btn"
          onClick={logout}
        >

          <FaSignOutAlt />

          <span>Logout</span>

        </button>

      </div>

    </aside>
  );
}

export default Sidebar;
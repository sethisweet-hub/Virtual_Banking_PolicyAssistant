import { Link } from "react-router-dom";
import { FaUniversity, FaGlobe } from "react-icons/fa";
import { useLanguage } from "../context/LanguageContext";

import "../styles/Navbar.css";

function Navbar() {
  const { language, changeLanguage, t } = useLanguage();
 // const { t } = useLanguage();
  return (
    <nav className="navbar">

      {/* Logo */}
      <div className="logo">
        <FaUniversity />
        <span>Virtual Banking Policy Assistant</span>
      </div>

      {/* Navigation Links */}
      <ul className="nav-links">

        <li>
          <a href="#home">{t("home")}</a>
        </li>

        <li>
          <a href="#features">{t("whyChoose")}</a>
        </li>

        <li>
          <a href="#how">{t("howItWorks")}</a>
        </li>

       <li><a href="#contact">{t("contact")}</a></li>
      </ul>

      {/* Right Side */}
      <div className="nav-buttons">

        {/* Language Selector */}
        <div className="language-selector">

          <FaGlobe />

          <select
            value={language}
            onChange={(e) => changeLanguage(e.target.value)}
          >
            <option value="en">English</option>
            <option value="hi">हिन्दी</option>
            <option value="gu">ગુજરાતી</option>
          </select>

        </div>

        {/* Login */}
        <Link
          to="/login"
          className="login-btn"
        >
          {t("login")}
        </Link>

        {/* Register */}
        <Link
          to="/register"
          className="register-btn"
        >
          {t("register")}
        </Link>

      </div>

    </nav>
  );
}

export default Navbar;
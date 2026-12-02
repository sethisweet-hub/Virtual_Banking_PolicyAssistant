import {
  FaArrowRight,
  FaComments,
  FaShieldAlt
} from "react-icons/fa";

import { useLanguage } from "../context/LanguageContext";

import "../styles/Hero.css";

function Hero() {

  const { t } = useLanguage();

  return (
    <section className="hero" id="home">

      <div className="hero-left">

        {/* AI Badge */}
        <span className="hero-badge">
          🤖 {t("aiPowered")}
        </span>

        {/* Heading */}
        <h1>
          {t("heroTitle")}
        </h1>

        {/* Description */}
        <p>
          {t("heroDescription")}
        </p>

        {/* Buttons */}
        <div className="hero-buttons">

          <button className="primary-btn">
            {t("startChat")}
            <FaArrowRight />
          </button>

          <button className="secondary-btn">
            {t("explorePolicies")}
          </button>

        </div>

        {/* Information */}
        <div className="hero-info">

          <div>
            <FaComments />
            <span>{t("assistance247")}</span>
          </div>

          <div>
            <FaShieldAlt />
            <span>{t("secureReliable")}</span>
          </div>

        </div>

      </div>

      {/* Right Chat Preview */}
      <div className="hero-right">

        <div className="chat-card">

          <div className="chat-header">
            🤖 {t("bankingAI")}
          </div>

          <div className="message user">
            👤 {t("whatIsKyc")}
          </div>

          <div className="message bot">
            🤖 {t("kycAnswer")}
          </div>

          <div className="message user">
            👤 {t("requiredDocuments")}
          </div>

          <div className="message bot">
            🤖 {t("documentsAnswer")}
          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;
import {
  FaUniversity,
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaFacebookF,
  FaLinkedinIn,
  FaGithub,
} from "react-icons/fa";

import "../styles/Footer.css";

function Footer() {
  return (
    <footer className="footer" id="contact">

      <div className="footer-container">

        <div className="footer-column">

          <div className="footer-logo">
            <FaUniversity />
            <span>Virtual Banking Policy Assistant</span>
          </div>

          <p>
            An AI-powered platform that helps users understand banking
            policies, RBI guidelines, KYC regulations, loans, and financial
            services quickly and securely.
          </p>

        </div>

        <div className="footer-column">

          <h3>Quick Links</h3>

          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#features">Features</a></li>
            <li><a href="#how">How It Works</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>

        </div>

        <div className="footer-column">

          <h3>Contact</h3>

          <p>
            <FaEnvelope /> support@virtualbanking.com
          </p>

          <p>
            <FaPhoneAlt /> +91 9876543210
          </p>

          <p>
            <FaMapMarkerAlt /> India
          </p>

        </div>

        <div className="footer-column">

          <h3>Follow Us</h3>

          <div className="social-icons">

            <a href="#"><FaFacebookF /></a>

            <a href="#"><FaLinkedinIn /></a>

            <a href="#"><FaGithub /></a>

          </div>

        </div>

      </div>

      <hr />

      <div className="copyright">
        © 2026 Virtual Banking Policy Assistant | All Rights Reserved.
      </div>

    </footer>
  );
}

export default Footer;
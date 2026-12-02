import { useState } from "react";

import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaPaperPlane,
} from "react-icons/fa";

import axios from "axios";

import "../styles/Contact.css";


function Contact() {

  // =====================================================
  // FORM STATE
  // =====================================================

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });


  const [sending, setSending] = useState(false);


  // =====================================================
  // HANDLE INPUT
  // =====================================================

  const handleChange = (e) => {

    const {
      name,
      value,
    } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });

  };


  // =====================================================
  // SEND MESSAGE
  // =====================================================

  const handleSubmit = async (e) => {

    e.preventDefault();

    // ==========================================
    // VALIDATION
    // ==========================================

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.subject.trim() ||
      !formData.message.trim()
    ) {

      alert(
        "Please fill in all fields."
      );

      return;
    }


    try {

      setSending(true);

      console.log(
        "Sending contact message..."
      );

      console.log(
        formData
      );


      // ==========================================
      // SEND TO BACKEND
      // ==========================================

      const response =
        await axios.post(
          "http://localhost:5000/api/contact",
          formData
        );


      console.log(
        "CONTACT RESPONSE:",
        response.data
      );


      // ==========================================
      // SUCCESS
      // ==========================================

      if (
        response.data.success
      ) {

        alert(
          "Your message has been sent successfully."
        );


        // Clear form

        setFormData({
          name: "",
          email: "",
          subject: "",
          message: "",
        });

      }

    } catch (error) {

      console.error(
        "================================="
      );

      console.error(
        "CONTACT ERROR:",
        error
      );

      console.error(
        "ERROR MESSAGE:",
        error.message
      );

      console.error(
        "ERROR RESPONSE:",
        error.response
      );

      console.error(
        "ERROR DATA:",
        error.response?.data
      );

      console.error(
        "ERROR STATUS:",
        error.response?.status
      );

      console.error(
        "================================="
      );


      alert(
        error.response?.data?.message ||
        error.message ||
        "Unable to send your message."
      );

    } finally {

      setSending(false);

    }

  };


  // =====================================================
  // UI
  // =====================================================

  return (

    <section
      className="contact-section"
      id="contact"
    >

      {/* ==========================================
          TITLE
      ========================================== */}

      <div className="contact-title">

        <h2>
          Contact Us
        </h2>

        <p>
          Have questions?
          We'd love to hear from you.
        </p>

      </div>


      {/* ==========================================
          CONTAINER
      ========================================== */}

      <div className="contact-container">


        {/* ========================================
            CONTACT INFORMATION
        ======================================== */}

        <div className="contact-info">


          {/* EMAIL */}

          <div className="info-card">

            <FaEnvelope />

            <h3>
              Email
            </h3>

            <p>
              support@virtualbanking.com
            </p>

          </div>


          {/* PHONE */}

          <div className="info-card">

            <FaPhoneAlt />

            <h3>
              Phone
            </h3>

            <p>
              +91 9876543210
            </p>

          </div>


          {/* LOCATION */}

          <div className="info-card">

            <FaMapMarkerAlt />

            <h3>
              Location
            </h3>

            <p>
              India
            </p>

          </div>

        </div>


        {/* ========================================
            CONTACT FORM
        ======================================== */}

        <form
          className="contact-form"
          onSubmit={handleSubmit}
        >


          {/* NAME */}

          <input
            type="text"
            name="name"
            id="contact-name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            autoComplete="name"
          />


          {/* EMAIL */}

          <input
            type="email"
            name="email"
            id="contact-email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            autoComplete="email"
          />


          {/* SUBJECT */}

          <input
            type="text"
            name="subject"
            id="contact-subject"
            placeholder="Subject"
            value={formData.subject}
            onChange={handleChange}
          />


          {/* MESSAGE */}

          <textarea
            name="message"
            id="contact-message"
            rows="6"
            placeholder="Write your message..."
            value={formData.message}
            onChange={handleChange}
          />


          {/* SEND BUTTON */}

          <button
            type="submit"
            disabled={sending}
          >

            <FaPaperPlane />

            {sending
              ? "Sending..."
              : "Send Message"
            }

          </button>


        </form>

      </div>

    </section>

  );

}


export default Contact;
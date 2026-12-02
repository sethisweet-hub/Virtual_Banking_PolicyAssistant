import { useEffect, useState } from "react";
import axios from "axios";

import {
  FaSearch,
  FaEnvelope,
  FaEye,
  FaTrash,
  FaCheckCircle,
  FaClock,
  FaSync,
  FaTimes,
  FaEnvelopeOpen,
} from "react-icons/fa";

import AdminSidebar from "../components/AdminSidebar";
import "../styles/ManageContacts.css";


function ManageContacts() {

  // =====================================================
  // STATES
  // =====================================================

  const [contacts, setContacts] = useState([]);

  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");

  const [selectedContact, setSelectedContact] =
    useState(null);


  // =====================================================
  // FETCH CONTACT MESSAGES
  // =====================================================

  const fetchContacts = async () => {

    try {

      setLoading(true);

      const response = await axios.get(
        "http://localhost:5000/api/contact/all"
      );

      console.log(
        "CONTACTS:",
        response.data
      );

      setContacts(
        response.data.contacts || []
      );

    } catch (error) {

      console.error(
        "GET CONTACTS ERROR:",
        error
      );

      alert(
        error.response?.data?.message ||
        "Unable to load contact messages."
      );

    } finally {

      setLoading(false);

    }

  };


  // =====================================================
  // LOAD CONTACTS
  // =====================================================

  useEffect(() => {

    fetchContacts();

  }, []);


  // =====================================================
  // UPDATE STATUS
  // =====================================================

  const updateStatus = async (
    id,
    status
  ) => {

    try {

      await axios.put(
        `http://localhost:5000/api/contact/${id}/status`,
        {
          status,
        }
      );

      // Update locally

      setContacts((previousContacts) =>
        previousContacts.map((contact) =>
          contact._id === id
            ? {
                ...contact,
                status,
              }
            : contact
        )
      );

      // Update modal if open

      if (
        selectedContact &&
        selectedContact._id === id
      ) {

        setSelectedContact({
          ...selectedContact,
          status,
        });

      }

    } catch (error) {

      console.error(
        "UPDATE STATUS ERROR:",
        error
      );

      alert(
        error.response?.data?.message ||
        "Unable to update message status."
      );

    }

  };


  // =====================================================
  // DELETE CONTACT
  // =====================================================

  const deleteContact = async (id) => {

    const confirmDelete =
      window.confirm(
        "Are you sure you want to delete this message?"
      );

    if (!confirmDelete) {
      return;
    }


    try {

      await axios.delete(
        `http://localhost:5000/api/contact/${id}`
      );


      setContacts((previousContacts) =>
        previousContacts.filter(
          (contact) =>
            contact._id !== id
        )
      );


      setSelectedContact(null);


      alert(
        "Contact message deleted successfully."
      );

    } catch (error) {

      console.error(
        "DELETE CONTACT ERROR:",
        error
      );

      alert(
        error.response?.data?.message ||
        "Unable to delete message."
      );

    }

  };


  // =====================================================
  // STATISTICS
  // =====================================================

  const totalMessages =
    contacts.length;


  const newMessages =
    contacts.filter(
      (contact) =>
        contact.status === "New"
    ).length;


  const readMessages =
    contacts.filter(
      (contact) =>
        contact.status === "Read"
    ).length;


  const resolvedMessages =
    contacts.filter(
      (contact) =>
        contact.status === "Resolved"
    ).length;


  // =====================================================
  // SEARCH
  // =====================================================

  const filteredContacts =
    contacts.filter((contact) => {

      const searchText =
        search.toLowerCase();

      return (
        contact.name
          ?.toLowerCase()
          .includes(searchText) ||

        contact.email
          ?.toLowerCase()
          .includes(searchText) ||

        contact.subject
          ?.toLowerCase()
          .includes(searchText) ||

        contact.message
          ?.toLowerCase()
          .includes(searchText)
      );

    });


  // =====================================================
  // FORMAT DATE
  // =====================================================

  const formatDate = (date) => {

    if (!date) {
      return "—";
    }

    return new Date(date)
      .toLocaleDateString(
        "en-IN",
        {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }
      );

  };


  // =====================================================
  // FORMAT TIME
  // =====================================================

  const formatTime = (date) => {

    if (!date) {
      return "";
    }

    return new Date(date)
      .toLocaleTimeString(
        "en-IN",
        {
          hour: "2-digit",
          minute: "2-digit",
        }
      );

  };


  // =====================================================
  // LOADING SCREEN
  // =====================================================

  if (loading) {

    return (

      <div className="admin-layout">

        <AdminSidebar />

        <main className="manage-contacts-page">

          <div className="contacts-loading">

            <FaSync className="loading-spin" />

            <p>
              Loading contact messages...
            </p>

          </div>

        </main>

      </div>

    );

  }


  // =====================================================
  // MAIN UI
  // =====================================================

  return (

    <div className="admin-layout">

      <AdminSidebar />


      <main className="manage-contacts-page">


        {/* =================================================
            HEADER
        ================================================= */}

        <div className="contacts-page-header">

          <div>

            <h1>
              Contact Messages
            </h1>

            <p>
              Manage and respond to messages
              submitted by banking customers.
            </p>

          </div>


          <button
            className="contacts-refresh-btn"
            onClick={fetchContacts}
          >

            <FaSync />

            Refresh

          </button>

        </div>


        {/* =================================================
            STATISTICS
        ================================================= */}

        <div className="contacts-stats">


          {/* TOTAL */}

          <div className="contact-stat-card">

            <div className="contact-stat-icon total">

              <FaEnvelope />

            </div>

            <div>

              <span>
                Total Messages
              </span>

              <strong>
                {totalMessages}
              </strong>

            </div>

          </div>


          {/* NEW */}

          <div className="contact-stat-card">

            <div className="contact-stat-icon new">

              <FaClock />

            </div>

            <div>

              <span>
                New
              </span>

              <strong>
                {newMessages}
              </strong>

            </div>

          </div>


          {/* READ */}

          <div className="contact-stat-card">

            <div className="contact-stat-icon read">

              <FaEnvelopeOpen />

            </div>

            <div>

              <span>
                Read
              </span>

              <strong>
                {readMessages}
              </strong>

            </div>

          </div>


          {/* RESOLVED */}

          <div className="contact-stat-card">

            <div className="contact-stat-icon resolved">

              <FaCheckCircle />

            </div>

            <div>

              <span>
                Resolved
              </span>

              <strong>
                {resolvedMessages}
              </strong>

            </div>

          </div>

        </div>


        {/* =================================================
            MAIN CARD
        ================================================= */}

        <div className="contacts-card">


          {/* CARD HEADER */}

          <div className="contacts-card-header">

            <div>

              <h2>
                Customer Enquiries
              </h2>

              <p>
                View customer questions and
                contact requests.
              </p>

            </div>


            {/* SEARCH */}

            <div className="contact-search">

              <FaSearch />

              <input
                type="text"
                placeholder="Search messages..."
                value={search}
                onChange={(e) =>
                  setSearch(e.target.value)
                }
              />

            </div>

          </div>


          {/* =================================================
              EMPTY STATE
          ================================================= */}

          {filteredContacts.length === 0 ? (

            <div className="contacts-empty">

              <FaEnvelope />

              <h3>
                No messages found
              </h3>

              <p>

                {search
                  ? "No messages match your search."
                  : "Customer contact messages will appear here."
                }

              </p>

            </div>

          ) : (


            /* =================================================
               TABLE
            ================================================= */

            <div className="contacts-table-container">

              <table className="contacts-table">

                <thead>

                  <tr>

                    <th>
                      Customer
                    </th>

                    <th>
                      Subject
                    </th>

                    <th>
                      Message
                    </th>

                    <th>
                      Status
                    </th>

                    <th>
                      Date
                    </th>

                    <th>
                      Actions
                    </th>

                  </tr>

                </thead>


                <tbody>

                  {filteredContacts.map(
                    (contact) => (

                      <tr
                        key={contact._id}
                      >


                        {/* CUSTOMER */}

                        <td>

                          <div className="contact-customer">

                            <div className="contact-avatar">

                              {contact.name
                                ?.charAt(0)
                                .toUpperCase()}

                            </div>


                            <div>

                              <strong>
                                {contact.name}
                              </strong>

                              <small>
                                {contact.email}
                              </small>

                            </div>

                          </div>

                        </td>


                        {/* SUBJECT */}

                        <td>

                          <strong className="contact-subject">

                            {contact.subject}

                          </strong>

                        </td>


                        {/* MESSAGE */}

                        <td>

                          <p className="contact-message-preview">

                            {contact.message}

                          </p>

                        </td>


                        {/* STATUS */}

                        <td>

                          <span
                            className={`contact-status ${contact.status?.toLowerCase()}`}
                          >

                            {contact.status}

                          </span>

                        </td>


                        {/* DATE */}

                        <td>

                          <div className="contact-date">

                            <strong>
                              {formatDate(
                                contact.createdAt
                              )}
                            </strong>

                            <small>
                              {formatTime(
                                contact.createdAt
                              )}
                            </small>

                          </div>

                        </td>


                        {/* ACTIONS */}

                        <td>

                          <div className="contact-actions">


                            {/* VIEW */}

                            <button
                              className="contact-view-btn"
                              title="View message"
                              onClick={() => {

                                setSelectedContact(
                                  contact
                                );

                                // Automatically mark New as Read

                                if (
                                  contact.status ===
                                  "New"
                                ) {

                                  updateStatus(
                                    contact._id,
                                    "Read"
                                  );

                                }

                              }}
                            >

                              <FaEye />

                            </button>


                            {/* RESOLVE */}

                            {contact.status !==
                              "Resolved" && (

                              <button
                                className="contact-resolve-btn"
                                title="Mark as resolved"
                                onClick={() =>
                                  updateStatus(
                                    contact._id,
                                    "Resolved"
                                  )
                                }
                              >

                                <FaCheckCircle />

                              </button>

                            )}


                            {/* DELETE */}

                            <button
                              className="contact-delete-btn"
                              title="Delete message"
                              onClick={() =>
                                deleteContact(
                                  contact._id
                                )
                              }
                            >

                              <FaTrash />

                            </button>

                          </div>

                        </td>

                      </tr>

                    )
                  )}

                </tbody>

              </table>

            </div>

          )}

        </div>

      </main>


      {/* =====================================================
          VIEW MESSAGE MODAL
      ===================================================== */}

      {selectedContact && (

        <div
          className="contact-modal-overlay"
          onClick={() =>
            setSelectedContact(null)
          }
        >

          <div
            className="contact-modal"
            onClick={(e) =>
              e.stopPropagation()
            }
          >


            {/* MODAL HEADER */}

            <div className="contact-modal-header">

              <div>

                <h2>
                  Customer Message
                </h2>

                <p>
                  Contact enquiry details
                </p>

              </div>


              <button
                className="contact-modal-close"
                onClick={() =>
                  setSelectedContact(null)
                }
              >

                <FaTimes />

              </button>

            </div>


            {/* CUSTOMER */}

            <div className="modal-customer">

              <div className="modal-customer-avatar">

                {selectedContact.name
                  ?.charAt(0)
                  .toUpperCase()}

              </div>


              <div>

                <h3>
                  {selectedContact.name}
                </h3>

                <p>
                  {selectedContact.email}
                </p>

              </div>

            </div>


            {/* DETAILS */}

            <div className="modal-contact-details">


              <div className="modal-detail">

                <label>
                  Subject
                </label>

                <strong>
                  {selectedContact.subject}
                </strong>

              </div>


              <div className="modal-detail">

                <label>
                  Submitted
                </label>

                <strong>
                  {formatDate(
                    selectedContact.createdAt
                  )}

                  {" "}

                  {formatTime(
                    selectedContact.createdAt
                  )}

                </strong>

              </div>


              <div className="modal-detail">

                <label>
                  Status
                </label>

                <span
                  className={`contact-status ${selectedContact.status?.toLowerCase()}`}
                >

                  {selectedContact.status}

                </span>

              </div>


            </div>


            {/* MESSAGE */}

            <div className="full-message">

              <label>
                Customer Message
              </label>

              <div>

                {selectedContact.message}

              </div>

            </div>


            {/* MODAL ACTIONS */}

            <div className="contact-modal-actions">


              {selectedContact.status !==
                "Read" && (

                <button
                  className="mark-read-btn"
                  onClick={() =>
                    updateStatus(
                      selectedContact._id,
                      "Read"
                    )
                  }
                >

                  <FaEnvelopeOpen />

                  Mark as Read

                </button>

              )}


              {selectedContact.status !==
                "Resolved" && (

                <button
                  className="mark-resolved-btn"
                  onClick={() =>
                    updateStatus(
                      selectedContact._id,
                      "Resolved"
                    )
                  }
                >

                  <FaCheckCircle />

                  Mark as Resolved

                </button>

              )}


              <button
                className="modal-delete-btn"
                onClick={() =>
                  deleteContact(
                    selectedContact._id
                  )
                }
              >

                <FaTrash />

                Delete

              </button>

            </div>


          </div>

        </div>

      )}

    </div>

  );

}


export default ManageContacts;
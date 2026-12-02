import { useEffect, useState } from "react";
import axios from "axios";

import {
  FaBell,
  FaPaperPlane,
  FaTrash,
  FaUsers,
  FaUser,
  FaSync,
} from "react-icons/fa";

import AdminSidebar from "../components/AdminSidebar";
import "../styles/Notifications.css";


function Notifications() {

  const [notifications, setNotifications] =
    useState([]);

  const [users, setUsers] = useState([]);

  const [loading, setLoading] =
    useState(true);

  const [sending, setSending] =
    useState(false);

  const [formData, setFormData] =
    useState({
      userId: "all",
      title: "",
      message: "",
      type: "General",
    });


  // ==================================================
  // FETCH NOTIFICATIONS
  // ==================================================

  const fetchNotifications = async () => {

    try {

      setLoading(true);

      const res =
        await axios.get(
          "http://localhost:5000/api/notifications"
        );

      setNotifications(
        res.data.notifications || []
      );

    } catch (error) {

      console.error(
        "GET NOTIFICATIONS ERROR:",
        error
      );

    } finally {

      setLoading(false);

    }
  };


  // ==================================================
  // FETCH USERS
  // ==================================================

  const fetchUsers = async () => {

    try {

      const res =
        await axios.get(
          "http://localhost:5000/api/users"
        );

      setUsers(
        res.data.users || []
      );

    } catch (error) {

      console.error(
        "GET USERS ERROR:",
        error
      );

    }
  };


  // ==================================================
  // INITIAL LOAD
  // ==================================================

  useEffect(() => {

    fetchNotifications();
    fetchUsers();

  }, []);


  // ==================================================
  // INPUT CHANGE
  // ==================================================

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });

  };


  // ==================================================
  // SEND NOTIFICATION
  // ==================================================

  const sendNotification = async (e) => {

    e.preventDefault();


    if (
      !formData.title.trim() ||
      !formData.message.trim()
    ) {

      alert(
        "Please enter notification title and message."
      );

      return;
    }


    try {

      setSending(true);


      const res =
        await axios.post(
          "http://localhost:5000/api/notifications",
          formData
        );


      alert(
        res.data.message ||
        "Notification sent successfully."
      );


      setFormData({
        userId: "all",
        title: "",
        message: "",
        type: "General",
      });


      fetchNotifications();

    } catch (error) {

      console.error(
        "SEND NOTIFICATION ERROR:",
        error
      );

      alert(
        error.response?.data?.message ||
        "Unable to send notification."
      );

    } finally {

      setSending(false);

    }

  };


  // ==================================================
  // DELETE NOTIFICATION
  // ==================================================

  const deleteNotification = async (id) => {

    if (
      !window.confirm(
        "Delete this notification?"
      )
    ) {
      return;
    }


    try {

      await axios.delete(
        `http://localhost:5000/api/notifications/${id}`
      );


      fetchNotifications();

    } catch (error) {

      console.error(
        "DELETE NOTIFICATION ERROR:",
        error
      );

      alert(
        "Unable to delete notification."
      );

    }

  };


  // ==================================================
  // DELETE ALL
  // ==================================================

  const deleteAll = async () => {

    if (
      !window.confirm(
        "Delete ALL notifications?"
      )
    ) {
      return;
    }


    try {

      await axios.delete(
        "http://localhost:5000/api/notifications/all"
      );


      fetchNotifications();

    } catch (error) {

      console.error(
        "DELETE ALL ERROR:",
        error
      );

      alert(
        "Unable to delete notifications."
      );

    }

  };


  // ==================================================
  // FORMAT DATE
  // ==================================================

  const formatDate = (date) => {

    return new Date(date)
      .toLocaleString();

  };


  return (

    <div className="admin-layout">

      <AdminSidebar />


      <main className="notifications-page">


        {/* ==========================================
            HEADER
        ========================================== */}

        <div className="notification-header">

          <div>

            <h1>
              Notifications
            </h1>

            <p>
              Send important updates and
              messages to bank customers.
            </p>

          </div>


          <button
            className="notification-refresh"
            onClick={fetchNotifications}
          >

            <FaSync />

            Refresh

          </button>

        </div>



        {/* ==========================================
            CREATE NOTIFICATION
        ========================================== */}

        <div className="notification-grid">


          <div className="notification-form-card">

            <div className="card-title">

              <FaPaperPlane />

              <div>

                <h2>
                  Send Notification
                </h2>

                <p>
                  Create a message for customers.
                </p>

              </div>

            </div>


            <form
              onSubmit={sendNotification}
            >


              {/* RECIPIENT */}

              <div className="form-group">

                <label>
                  Send To
                </label>

                <select
                  name="userId"
                  value={formData.userId}
                  onChange={handleChange}
                >

                  <option value="all">
                    All Customers
                  </option>


                  {users.map((user) => (

                    <option
                      key={user._id}
                      value={user._id}
                    >

                      {user.name}
                      {" - "}
                      {user.email}

                    </option>

                  ))}

                </select>

              </div>



              {/* TYPE */}

              <div className="form-group">

                <label>
                  Notification Type
                </label>

                <select
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                >

                  <option value="General">
                    General
                  </option>

                  <option value="Policy">
                    Policy
                  </option>

                  <option value="Account">
                    Account
                  </option>

                  <option value="KYC">
                    KYC
                  </option>

                  <option value="System">
                    System
                  </option>

                  <option value="Chat">
                    Chat
                  </option>

                </select>

              </div>



              {/* TITLE */}

              <div className="form-group">

                <label>
                  Notification Title
                </label>

                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="Enter notification title"
                />

              </div>



              {/* MESSAGE */}

              <div className="form-group">

                <label>
                  Message
                </label>

                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write notification message..."
                  rows="6"
                />

              </div>



              <button
                type="submit"
                className="send-notification-btn"
                disabled={sending}
              >

                <FaPaperPlane />

                {sending
                  ? "Sending..."
                  : "Send Notification"}

              </button>


            </form>

          </div>



          {/* ========================================
              STATISTICS
          ======================================== */}

          <div className="notification-stat-card">

            <div className="notification-stat-icon">

              <FaBell />

            </div>

            <h3>
              Total Notifications
            </h3>

            <strong>
              {notifications.length}
            </strong>

            <p>
              Notifications created by
              administrators
            </p>

          </div>

        </div>



        {/* ==========================================
            NOTIFICATION LIST
        ========================================== */}

        <div className="notifications-list-card">


          <div className="list-header">

            <div>

              <h2>
                Notification History
              </h2>

              <p>
                View all notifications sent
                to customers.
              </p>

            </div>


            {notifications.length > 0 && (

              <button
                className="delete-all-btn"
                onClick={deleteAll}
              >

                <FaTrash />

                Delete All

              </button>

            )}

          </div>



          {loading ? (

            <div className="notification-loading">

              <FaSync />

              <p>
                Loading notifications...
              </p>

            </div>

          ) : notifications.length === 0 ? (

            <div className="notification-empty">

              <FaBell />

              <h3>
                No notifications yet
              </h3>

              <p>
                Notifications you create
                will appear here.
              </p>

            </div>

          ) : (

            <div className="notification-list">

              {notifications.map(
                (notification) => (

                  <div
                    className="notification-item"
                    key={notification._id}
                  >


                    <div className="notification-icon">

                      <FaBell />

                    </div>


                    <div className="notification-content">

                      <div className="notification-item-header">

                        <h3>
                          {notification.title}
                        </h3>

                        <span
                          className={`notification-type ${notification.type?.toLowerCase()}`}
                        >
                          {notification.type}
                        </span>

                      </div>


                      <p>
                        {notification.message}
                      </p>


                      <div className="notification-meta">

                        <span>

                          {notification.userId
                            ? (
                              <>
                                <FaUser />

                                {" "}

                                {
                                  notification
                                    .userId
                                    .name
                                }
                              </>
                            )
                            : (
                              <>
                                <FaUsers />

                                {" "}

                                Customer
                              </>
                            )}

                        </span>


                        <span>

                          {formatDate(
                            notification.createdAt
                          )}

                        </span>

                      </div>

                    </div>


                    <button
                      className="notification-delete-btn"
                      onClick={() =>
                        deleteNotification(
                          notification._id
                        )
                      }
                      title="Delete"
                    >

                      <FaTrash />

                    </button>


                  </div>

                )
              )}

            </div>

          )}

        </div>

      </main>

    </div>

  );
}

export default Notifications;
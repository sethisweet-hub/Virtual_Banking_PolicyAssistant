import { useEffect, useState } from "react";
import axios from "axios";

import {
  FaSearch,
  FaComments,
  FaSync,
  FaUser,
} from "react-icons/fa";

import AdminSidebar from "../components/AdminSidebar";
import "../styles/ManageChats.css";

function ManageChats() {
  const [chats, setChats] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  // =====================================================
  // GET ALL CHATS
  // =====================================================
  const fetchChats = async () => {
    try {
      setLoading(true);

      const res = await axios.get(
        "http://localhost:5000/api/chat/all"
      );

      console.log("ALL CHATS RESPONSE:", res.data);

      setChats(res.data.chats || []);
    } catch (error) {
      console.error("GET ALL CHATS ERROR:", error);

      alert(
        error.response?.data?.message ||
          "Unable to load chats."
      );
    } finally {
      setLoading(false);
    }
  };

  // =====================================================
  // LOAD CHATS
  // =====================================================
  useEffect(() => {
    fetchChats();
  }, []);

  // =====================================================
  // SEARCH
  // =====================================================
  const filteredChats = chats.filter((chat) => {
    const searchText = search.toLowerCase();

    const message =
      chat.message?.toLowerCase() || "";

    const response =
      chat.response?.toLowerCase() || "";

    const name =
      chat.userId?.name?.toLowerCase() || "";

    const email =
      chat.userId?.email?.toLowerCase() || "";

    return (
      message.includes(searchText) ||
      response.includes(searchText) ||
      name.includes(searchText) ||
      email.includes(searchText)
    );
  });

  // =====================================================
  // LOADING
  // =====================================================
  if (loading) {
    return (
      <div className="manage-chats">
        <AdminSidebar />

        <main className="chat-content">

          <div className="chat-loading">

            <FaSync className="loading-icon" />

            <h2>Loading Chats...</h2>

            <p>
              Please wait while conversations are
              being loaded.
            </p>

          </div>

        </main>
      </div>
    );
  }

  // =====================================================
  // PAGE
  // =====================================================
  return (
    <div className="manage-chats">

      <AdminSidebar />

      <main className="chat-content">

        {/* ============================================
            HEADER
        ============================================ */}

        <div className="chat-page-header">

          <div>

            <h1>
              Manage Chats
            </h1>

            <p>
              Monitor conversations between customers
              and the AI Banking Assistant.
            </p>

          </div>

          <button
            className="refresh-chat-btn"
            onClick={fetchChats}
          >
            <FaSync />
            Refresh
          </button>

        </div>


        {/* ============================================
            CHAT STATISTICS
        ============================================ */}

        <div className="chat-stats">

          <div className="chat-stat-card">

            <div className="chat-stat-icon">
              <FaComments />
            </div>

            <div>

              <span>
                Total Conversations
              </span>

              <strong>
                {chats.length}
              </strong>

            </div>

          </div>


          <div className="chat-stat-card">

            <div className="chat-stat-icon">
              <FaUser />
            </div>

            <div>

              <span>
                Active Records
              </span>

              <strong>
                {filteredChats.length}
              </strong>

            </div>

          </div>

        </div>


        {/* ============================================
            SEARCH
        ============================================ */}

        <div className="search-chat">

          <FaSearch />

          <input
            type="text"
            placeholder="Search by customer, email or question..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />

        </div>


        {/* ============================================
            CHAT LIST
        ============================================ */}

        <div className="chat-list">

          {filteredChats.length === 0 ? (

            <div className="empty-chat">

              <FaComments />

              <h2>
                No conversations found
              </h2>

              <p>
                {chats.length === 0
                  ? "No customer conversations have been recorded yet."
                  : "No conversations match your search."
                }
              </p>

            </div>

          ) : (

            filteredChats.map((chat) => (

              <div
                className="chat-card"
                key={chat._id}
              >

                {/* ==================================
                    CHAT HEADER
                ================================== */}

                <div className="chat-header">

                  <div className="chat-user-icon">
                    <FaUser />
                  </div>

                  <div className="chat-user-details">

                    <h3>
                      {chat.userId?.name ||
                        "Unknown Customer"}
                    </h3>

                    <small>
                      {chat.userId?.email ||
                        "Email not available"}
                    </small>

                    {chat.userId?.customerId && (
                      <small>
                        Customer ID:{" "}
                        {chat.userId.customerId}
                      </small>
                    )}

                  </div>

                  <div className="chat-date">

                    {chat.createdAt
                      ? new Date(
                          chat.createdAt
                        ).toLocaleString()
                      : "Date unavailable"}

                  </div>

                </div>


                {/* ==================================
                    CHAT BODY
                ================================== */}

                <div className="chat-body">

                  {/* USER MESSAGE */}

                  <div className="message-section">

                    <div className="message-label">
                      <span>
                        Customer
                      </span>
                    </div>

                    <div className="user-message">
                      {chat.message ||
                        "No message available."}
                    </div>

                  </div>


                  {/* AI RESPONSE */}

                  <div className="message-section">

                    <div className="message-label ai-label">
                      <span>
                        AI Banking Assistant
                      </span>
                    </div>

                    <div className="ai-message">

                      {chat.response ||
                        "No AI response available."}

                    </div>

                  </div>

                </div>

              </div>

            ))

          )}

        </div>

      </main>

    </div>
  );
}

export default ManageChats;
import { useEffect, useState } from "react";
import axios from "axios";
import {
  FaComments,
  FaUser,
  FaRobot,
  FaTrash
} from "react-icons/fa";

import Sidebar from "../components/Sidebar";
import "../styles/ChatHistory.css";

function ChatHistory() {
  const [chats, setChats] = useState([]);
  const [loading, setLoading] = useState(true);

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  // ==========================
  // Load Chat History
  // ==========================

  const fetchHistory = async () => {
    try {
      if (!user?.id) {
        setLoading(false);
        return;
      }

      const response = await axios.get(
        `http://localhost:5000/api/chat/history/${user.id}`
      );

      setChats(response.data.chats || []);

    } catch (error) {
      console.error(
        "CHAT HISTORY ERROR:",
        error
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  // ==========================
  // Clear History
  // ==========================

  const clearHistory = () => {
    alert(
      "Chat history is stored in the database. Delete functionality will be added from the backend."
    );
  };

  return (
    <div className="user-layout">

      <Sidebar />

      <main className="history-content">

        {/* Header */}

        <div className="history-header">

          <div>
            <h1>
              Chat History
            </h1>

            <p>
              View your previous conversations
              with the Virtual Banking Assistant.
            </p>
          </div>

          <FaComments className="history-header-icon" />

        </div>


        {/* Loading */}

        {loading && (

          <div className="history-message">

            Loading chat history...

          </div>

        )}


        {/* No History */}

        {!loading && chats.length === 0 && (

          <div className="empty-history">

            <FaComments />

            <h2>
              No Chat History
            </h2>

            <p>
              Your conversations with the
              banking assistant will appear here.
            </p>

          </div>

        )}


        {/* Chat History */}

        {!loading && chats.length > 0 && (

          <div className="history-list">

            {chats.map((chat) => (

              <div
                className="history-card"
                key={chat._id}
              >

                {/* User Message */}

                <div className="history-message-row">

                  <div className="message-icon user-icon">
                    <FaUser />
                  </div>

                  <div className="message-content">

                    <span className="message-label">
                      You
                    </span>

                    <p>
                      {chat.message}
                    </p>

                  </div>

                </div>


                {/* AI Response */}

                <div className="history-message-row">

                  <div className="message-icon ai-icon">
                    <FaRobot />
                  </div>

                  <div className="message-content">

                    <span className="message-label">
                      Banking Assistant
                    </span>

                    <p>
                      {chat.response}
                    </p>

                  </div>

                </div>


                {/* Date */}

                {chat.createdAt && (

                  <div className="chat-date">

                    {new Date(
                      chat.createdAt
                    ).toLocaleString()}

                  </div>

                )}

              </div>

            ))}

          </div>

        )}

      </main>

    </div>
  );
}

export default ChatHistory;
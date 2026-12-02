import { useState, useEffect } from "react";
import axios from "axios";

import Sidebar from "../components/Sidebar";
import ChatMessage from "../components/ChatMessage";

import "../styles/Chat.css";

function Chat() {
  const user = JSON.parse(localStorage.getItem("user"));

  const [history, setHistory] = useState([]);

  const [messages, setMessages] = useState([
    {
      sender: "ai",
      text: "Hello 👋 I am your Virtual Banking Assistant. How can I help you today?",
    },
  ]);

  const [message, setMessage] = useState("");

  // ==========================
  // Load Chat History
  // ==========================
  const loadHistory = async () => {
    try {
      if (!user?.id) return;

      const res = await axios.get(
        `http://localhost:5000/api/chat/history/${user.id}`
      );

      setHistory(res.data.chats || []);
    } catch (error) {
      console.log("Error loading chat history:", error);
    }
  };

  useEffect(() => {
    loadHistory();
  }, []);

  // ==========================
  // Send Message
  // ==========================
  const sendMessage = async () => {
    if (message.trim() === "") return;

    if (!user?.id) {
      alert("Please login again.");
      return;
    }

    const userMessage = {
      sender: "user",
      text: message,
    };

    setMessages((prev) => [...prev, userMessage]);

    const currentMessage = message;

    setMessage("");

    try {
      const res = await axios.post(
        "http://localhost:5000/api/chat/send",
        {
          userId: user.id,
          message: currentMessage,
        }
      );

      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          text: res.data.chat.response,
        },
      ]);

      loadHistory();

    } catch (error) {
      console.log("Chat error:", error);

      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          text: "Sorry, I could not process your question. Please try again.",
        },
      ]);
    }
  };

  return (
    <div className="chat-layout">

      {/* Main User Sidebar */}
      <Sidebar />

      {/* Chat Area */}
      <main className="chat-page">

        {/* Header */}
        <div className="chat-header">

          <div className="chat-title">

            <span className="chat-robot">🤖</span>

            <div>
              <h1>AI Banking Assistant</h1>
              <p>Ask anything about banking policies</p>
            </div>

          </div>

        </div>

        {/* Chat Messages */}
        <div className="chat-box">

          {messages.map((chat, index) => (
            <ChatMessage
              key={index}
              sender={chat.sender}
              text={chat.text}
            />
          ))}

        </div>

        {/* Input */}
        <div className="chat-input">

          <input
            type="text"
            placeholder="Ask your banking question..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                sendMessage();
              }
            }}
          />

          <button onClick={sendMessage}>
            Send
          </button>

        </div>

      </main>

    </div>
  );
}

export default Chat;
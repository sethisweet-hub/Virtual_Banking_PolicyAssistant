import "../styles/ChatSidebar.css";

function ChatSidebar({
  chats,
  selectedChat,
  setSelectedChat,
  newChat,
}) {
  return (
    <div className="chat-sidebar">

      <button className="new-chat-btn" onClick={newChat}>
        + New Chat
      </button>

      <h3>Recent Chats</h3>

      <div className="chat-history">

        {chats.length === 0 ? (

          <p className="no-chat">
            No previous chats
          </p>

        ) : (

          chats.map((chat, index) => (

            <div
              key={index}
              className={
                selectedChat === index
                  ? "history-card active"
                  : "history-card"
              }
              onClick={() => setSelectedChat(index)}
            >

              <h4>
                {chat.message.length > 25
                  ? chat.message.substring(0, 25) + "..."
                  : chat.message}
              </h4>

              <small>
                {new Date(chat.createdAt).toLocaleDateString()}
              </small>

            </div>

          ))

        )}

      </div>

    </div>
  );
}

export default ChatSidebar;
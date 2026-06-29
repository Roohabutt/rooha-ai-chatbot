import BotAvatar from "./BotAvatar";
import Message from "./Message";
import InputBox from "./InputBox";

function ChatBox({
  messages,
  input,
  setInput,
  sendMessage,
  isTyping,
  messagesEndRef,
  handleSuggestion,
  clearChat,
  darkMode,
  setDarkMode,
  exportChat,
}) {
  return (
    <div className="chat-box">
      <div className="header">
        <BotAvatar />

        <div>
          <h1>RoohaBot</h1>
          <p className="subtitle">
            Your Personal AI Portfolio Assistant
          </p>
        </div>

        <div className="header-actions">
          <button
            className="theme-btn"
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? "☀️ Light" : "🌙 Dark"}
          </button>

          <button className="clear-btn" onClick={clearChat}>
            🗑 Clear
          </button>

          <a href="/Rooha_Ibrar_Butt_CV.pdf" download className="download-btn">
            📄 CV
          </a>

          <button className="export-btn" onClick={exportChat}>
            💾 Export
          </button>
        </div>
      </div>

      <div className="messages">
        {messages.map((msg, index) => (
          <Message key={index} msg={msg} />
        ))}

        {isTyping && (
          <div className="message bot typing">
            <span></span>
            <span></span>
            <span></span>
          </div>
        )}

        <div ref={messagesEndRef}></div>
      </div>

      <div className="suggestions">
        <button onClick={() => handleSuggestion("Who is Rooha?")}>
          👩 About Rooha
        </button>

        <button onClick={() => handleSuggestion("What are Rooha's skills?")}>
          💻 Skills
        </button>

        <button onClick={() => handleSuggestion("Show Rooha's projects")}>
          📂 Projects
        </button>

        <button onClick={() => handleSuggestion("How can I contact Rooha?")}>
          📧 Contact
        </button>

        <button onClick={() => handleSuggestion("Show Rooha's portfolio")}>
          🌐 Portfolio
        </button>

        <button onClick={() => handleSuggestion("Show Rooha's resume")}>
          📄 Resume
        </button>
      </div>

      <InputBox
        input={input}
        setInput={setInput}
        sendMessage={sendMessage}
      />
    </div>
  );
}

export default ChatBox;
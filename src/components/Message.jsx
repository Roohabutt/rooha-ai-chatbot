import { useState } from "react";

function Message({ msg }) {
  const [copied, setCopied] = useState(false);

  const copyMessage = () => {
    navigator.clipboard.writeText(msg.text);
    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 1500);
  };

  const formatText = (text) => {
    const urlRegex = /(https?:\/\/[^\s]+)/g;

    return text.split("\n").map((line, index) => (
      <span key={index}>
        {line.split(urlRegex).map((part, i) =>
          urlRegex.test(part) ? (
            <a
              key={i}
              href={part}
              target="_blank"
              rel="noreferrer"
              className="chat-link"
            >
              {part}
            </a>
          ) : (
            part
          )
        )}
        <br />
      </span>
    ));
  };

  return (
    <div className={`message ${msg.sender}`}>
      <p>{formatText(msg.text)}</p>

      <div className="message-footer">
        <span className="time">{msg.time}</span>

        {msg.sender === "bot" && (
          <button className="copy-btn" onClick={copyMessage}>
            {copied ? "✅ Copied" : "📋 Copy"}
          </button>
        )}
      </div>
    </div>
  );
}

export default Message;
import { useEffect, useRef, useState } from "react";
import "./App.css";
import ChatBox from "./components/ChatBox";

function App() {
  const getTime = () => {
    return new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const welcomeText = `👋 Welcome to RoohaBot!

I am Rooha's personal AI portfolio assistant.

Ask me about:
💻 Skills  |  📂 Projects
🎓 Education  |  📄 Resume
📧 Contact  |  🌐 Portfolio

Choose a suggestion below to start.`;

  const defaultMessage = {
    text: welcomeText,
    sender: "bot",
    time: getTime(),
  };

  const [messages, setMessages] = useState(() => {
    const savedMessages = localStorage.getItem("roohaBotMessages");

    if (savedMessages) {
      return JSON.parse(savedMessages);
    }

    return [defaultMessage];
  });

  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [darkMode, setDarkMode] = useState(true);

  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, isTyping]);

  useEffect(() => {
    localStorage.setItem("roohaBotMessages", JSON.stringify(messages));
  }, [messages]);

  const getGeminiReply = async (userQuestion) => {
    const response = await fetch("https://rooha-ai-chatbot.onrender.com/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message: userQuestion,
      }),
    });

    const data = await response.json();
    return data.reply;
  };

  const sendMessage = async (customMessage = null) => {
    const messageText = customMessage || input;

    if (messageText.trim() === "") return;

    setMessages((prev) => [
      ...prev,
      {
        text: messageText,
        sender: "user",
        time: getTime(),
      },
    ]);

    setInput("");
    setIsTyping(true);

    try {
      const botReply = await getGeminiReply(messageText);

      setMessages((prev) => [
        ...prev,
        {
          text: botReply,
          sender: "bot",
          time: getTime(),
        },
      ]);
    } catch (error) {
      console.error(error);

      setMessages((prev) => [
        ...prev,
        {
          text: "❌ Could not connect to backend server.",
          sender: "bot",
          time: getTime(),
        },
      ]);
    }

    setIsTyping(false);
  };

  const handleSuggestion = (text) => {
    sendMessage(text);
  };

  const clearChat = () => {
    const newDefaultMessage = {
      text: welcomeText,
      sender: "bot",
      time: getTime(),
    };

    setMessages([newDefaultMessage]);
    localStorage.removeItem("roohaBotMessages");
    setInput("");
    setIsTyping(false);
  };

  const exportChat = () => {
    const chatText = messages
      .map((msg) => `${msg.sender.toUpperCase()} (${msg.time}): ${msg.text}`)
      .join("\n\n");

    const blob = new Blob([chatText], {
      type: "text/plain",
    });

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "RoohaBot-Chat.txt";
    a.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className={darkMode ? "app dark-theme" : "app light-theme"}>
      <ChatBox
        messages={messages}
        input={input}
        setInput={setInput}
        sendMessage={sendMessage}
        isTyping={isTyping}
        messagesEndRef={messagesEndRef}
        handleSuggestion={handleSuggestion}
        clearChat={clearChat}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        exportChat={exportChat}
      />
    </div>
  );
}

export default App;
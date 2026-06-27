function InputBox({ input, setInput, sendMessage }) {
  const startListening = () => {
    console.log("Mic button clicked");

    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    console.log("SpeechRecognition:", SpeechRecognition);

    if (!SpeechRecognition) {
      alert("Speech Recognition not supported. Please use Google Chrome.");
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = "en-US";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      console.log("Listening started...");
    };

    recognition.onresult = (event) => {
      console.log("Speech result:", event);

      const voiceText = event.results[0][0].transcript;

      console.log("Voice text:", voiceText);

      setInput(voiceText);

      sendMessage(voiceText);
    };

    recognition.onerror = (event) => {
      console.log("Speech Error:", event.error);
      alert("Mic error: " + event.error);
    };

    recognition.onend = () => {
      console.log("Listening ended");
    };

    recognition.start();
  };

  return (
    <div className="input-area">
      <input
        id="chat-input"
        name="chat-input"
        type="text"
        placeholder="Ask about Rooha..."
        autoComplete="off"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            sendMessage();
          }
        }}
      />

      <button type="button" className="mic-btn" onClick={startListening}>
        🎤
      </button>

      <button type="button" onClick={() => sendMessage()}>
        Send
      </button>
    </div>
  );
}

export default InputBox;
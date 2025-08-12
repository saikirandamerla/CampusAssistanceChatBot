import React, { useState } from "react";

export default function ChatPage() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (input.trim() !== "") {
      setMessages([...messages, { text: input, sender: "user" }]);
      setInput("");
      
      // Simulate AI response after a delay
      setTimeout(() => {
        setMessages(prev => [...prev, { text: "Thank you for your message! How else can I help you?", sender: "ai" }]);
      }, 1000);
    }
  };

  return (
    <div className="chat-container">
      {/* Header with logout button */}
      <header className="chat-header">
        <span className="title">IARE Chatbot</span>
        <button className="logout-btn">🚪 Logout</button>
      </header>
      
      {/* Messages area */}
      <div className="messages-container">
        {messages.length === 0 ? (
          <div className="welcome-section">
            <div className="bot-icon">🤖</div>
            <div className="welcome-text">Hello! I'm your Campus Assistant AI. How can I help you today?</div>
          </div>
        ) : (
          messages.map((msg, index) => (
            <div key={index} className={`message ${msg.sender}`}>
              <div className="message-content">{msg.text}</div>
            </div>
          ))
        )}
      </div>
      
      {/* Input bar */}
      <div className="input-container">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
          placeholder="Type your message here..."
          className="message-input"
        />
        <button onClick={handleSend} className="send-button">
          <span>➤</span>
        </button>
      </div>
      
      {/* Styling to match the image exactly */}
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        
        html, body, #root {
          height: 100%;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          width: 100%;
        }
        
        .chat-container {
          display: flex;
          flex-direction: column;
          height: 100vh;
          background: #1a1a1a;
        }
        
        .chat-header {
          background: #000;
          color: #00ff7f;
          padding: 15px 20px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom: 1px solid #333;
        }
        
        .title {
          font-size: 1.2rem;
          font-weight: 600;
        }
        
        .logout-btn {
          background: #dc2626;
          color: white;
          border: none;
          padding: 8px 16px;
          border-radius: 6px;
          cursor: pointer;
          font-size: 0.9rem;
          transition: background 0.3s ease;
        }
        
        .logout-btn:hover {
          background: #b91c1c;
        }
        
        .messages-container {
          flex: 1;
          overflow-y: auto;
          padding: 20px;
          display: flex;
          flex-direction: column;
          gap: 15px;
          background: #2d2d2d;
        }
        
        .welcome-section {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          height: 100%;
          text-align: center;
          color: white;
        }
        
        .bot-icon {
          font-size: 4rem;
          margin-bottom: 20px;
          color: #00ff7f;
        }
        
        .welcome-text {
          font-size: 1.1rem;
          max-width: 400px;
          line-height: 1.6;
          color: #e0e0e0;
        }
        
        .message {
          display: flex;
          margin-bottom: 10px;
        }
        
        .message.user {
          justify-content: flex-end;
        }
        
        .message.ai {
          justify-content: flex-start;
        }
        
        .message-content {
          max-width: 70%;
          padding: 12px 18px;
          border-radius: 18px;
          font-size: 0.95rem;
          line-height: 1.4;
          word-wrap: break-word;
        }
        
        .message.user .message-content {
          background: #00ff7f;
          color: #000;
          border-bottom-right-radius: 4px;
        }
        
        .message.ai .message-content {
          background: #404040;
          color: white;
          border-bottom-left-radius: 4px;
        }
        
        .input-container {
          display: flex;
          padding: 20px;
          gap: 12px;
          background: #1a1a1a;
          border-top: 1px solid #333;
        }
        
        .message-input {
          flex: 1;
          padding: 14px 18px;
          border: 1px solid #404040;
          border-radius: 25px;
          background: #2d2d2d;
          color: white;
          font-size: 1rem;
          outline: none;
          transition: all 0.3s ease;
        }
        
        .message-input::placeholder {
          color: #888;
        }
        
        .message-input:focus {
          border-color: #00ff7f;
          box-shadow: 0 0 0 2px rgba(0, 255, 127, 0.2);
        }
        
        .send-button {
          width: 50px;
          height: 50px;
          border: none;
          border-radius: 50%;
          background: #00ff7f;
          color: #000;
          font-size: 1.2rem;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;
        }
        
        .send-button:hover {
          background: #00cc66;
          transform: scale(1.05);
        }
        
        .send-button:active {
          transform: scale(0.95);
        }
        
        /* Scrollbar styling */
        .messages-container::-webkit-scrollbar {
          width: 6px;
        }
        
        .messages-container::-webkit-scrollbar-track {
          background: #1a1a1a;
        }
        
        .messages-container::-webkit-scrollbar-thumb {
          background: #404040;
          border-radius: 3px;
        }
        
        .messages-container::-webkit-scrollbar-thumb:hover {
          background: #555;
        }
      `}</style>
    </div>
  );
}
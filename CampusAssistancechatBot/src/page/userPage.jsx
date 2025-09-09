
import React, { useState } from "react";
import { FaSignOutAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/sidebar";

export default function UserDashboard() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [history, setHistory] = useState([]);
  const navigate = useNavigate();
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY || import.meta.env.VITE_GOOGLE_API_KEY;

  const handleSend = async () => {
    if (input.trim() === "") return;

    // Add user's message to chat
    const newMessages = [...messages, { text: input, sender: "user" }];
    setMessages(newMessages);
    setHistory((prev) => [...prev, { text: input, sender: "user" }]);
    setInput("");

    try {
      if (!apiKey) {
        setMessages((prev) => [
          ...prev,
          { text: "Server is down. Please try again later.", sender: "ai" },
        ]);
        return;
      }

      // Call Gemini Generative Language API (PaLM text-bison is deprecated)
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent?key=${apiKey}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            contents: [
              {
                role: "user",
                parts: [{ text: input }],
              },
            ],
            generationConfig: {
              temperature: 0.8,
              topK: 40,
              topP: 0.95,
              maxOutputTokens: 300,
            },
          }),
        }
      );

      if (!res.ok) {
        const errorBody = await res.text();
        console.error("Gemini API error:", res.status, errorBody);
        setMessages((prev) => [
          ...prev,
          { text: `API error (${res.status}). Check console for details.`, sender: "ai" },
        ]);
        return;
      }

      const data = await res.json();
      const aiResponse =
        data?.candidates?.[0]?.content?.parts?.[0]?.text ||
        "Sorry, I couldn't understand that.";

  // Add AI's response to chat
  setMessages((prev) => [...prev, { text: aiResponse, sender: "ai" }]);
  setHistory((prev) => [...prev, { text: aiResponse, sender: "ai" }]);
    } catch (error) {
      console.error("API Error:", error);
      setMessages((prev) => [
        ...prev,
        { text: "Error connecting to AI service.", sender: "ai" },
      ]);
    }
  };

  const handleLogout = () => {
    navigate("/");
  };

  return (
    <div style={{ display: 'flex', height: '100vh' }}>
      <Sidebar open={sidebarOpen} onToggle={() => setSidebarOpen((prev) => !prev)} history={history} />
      <div className="chat-container" style={{ flex: 1 }}>
      {/* Header */}
      <header className="chat-header">
        <span className="title">IARE Chatbot</span>
        <button type="button" className="btn btn-danger btn-sm" onClick={handleLogout}>
          <FaSignOutAlt className="me-1" /> Logout
        </button>
      </header>

      {/* Messages */}
      <div className="messages-container">
        {messages.length === 0 ? (
          <div className="welcome-section">
            <div className="bot-icon">🤖</div>
            <div className="welcome-text">
              Hello! I'm your Campus Assistant AI. How can I help you today?
            </div>
          </div>
        ) : (
          messages.map((msg, index) => (
            <div key={index} className={`message ${msg.sender}`}>
              <div className="message-content">{msg.text}</div>
            </div>
          ))
        )}
      </div>

      {/* Input */}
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

      {/* Styles */}
      <style>{`
        * { margin: 0; padding: 0; box-sizing: border-box; }
        html, body, #root { height: 100%; font-family: Arial, sans-serif; width: 100%; }
        .chat-container { display: flex; flex-direction: column; height: 100vh; background: #1a1a1a; }
        .chat-header { background: #000; color: #00ff7f; padding: 15px 20px; display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #333; }
        .title { font-size: 1.2rem; font-weight: 600; }
        .logout-btn { background: #dc2626; color: white; border: none; padding: 8px 16px; border-radius: 6px; cursor: pointer; font-size: 0.9rem; }
        .logout-btn:hover { background: #b91c1c; }
        .messages-container { flex: 1; overflow-y: auto; padding: 20px; display: flex; flex-direction: column; gap: 15px; background: #2d2d2d; }
        .welcome-section { display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100%; text-align: center; color: white; }
        .bot-icon { font-size: 4rem; margin-bottom: 20px; color: #00ff7f; }
        .welcome-text { font-size: 1.1rem; max-width: 400px; line-height: 1.6; color: #e0e0e0; }
        .message { display: flex; }
        .message.user { justify-content: flex-end; }
        .message.ai { justify-content: flex-start; }
        .message-content { max-width: 70%; padding: 12px 18px; border-radius: 18px; font-size: 0.95rem; line-height: 1.4; }
        .message.user .message-content { background: #00ff7f; color: #000; border-bottom-right-radius: 4px; }
        .message.ai .message-content { background: #404040; color: white; border-bottom-left-radius: 4px; }
        .input-container { display: flex; padding: 20px; gap: 12px; background: #1a1a1a; border-top: 1px solid #333; }
        .message-input { flex: 1; padding: 14px 18px; border: 1px solid #404040; border-radius: 25px; background: #2d2d2d; color: white; font-size: 1rem; outline: none; }
        .message-input::placeholder { color: #888; }
        .message-input:focus { border-color: #00ff7f; box-shadow: 0 0 0 2px rgba(0, 255, 127, 0.2); }
        .send-button { width: 50px; height: 50px; border: none; border-radius: 50%; background: #00ff7f; color: #000; font-size: 1.2rem; cursor: pointer; display: flex; align-items: center; justify-content: center; }
        .send-button:hover { background: #00cc66; transform: scale(1.05); }
        .messages-container::-webkit-scrollbar { width: 6px; }
        .messages-container::-webkit-scrollbar-thumb { background: #404040; border-radius: 3px; }
      `}</style>
      </div>
    </div>
  );
}

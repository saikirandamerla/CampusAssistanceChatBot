import React, { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { FaPaperPlane, FaSignOutAlt, FaUser, FaRobot } from 'react-icons/fa'
import supabase from '../supabase/supabase.js'

function UserDashboard() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      content: 'Hello! I\'m your Campus Assistant AI. How can I help you today?',
      timestamp: new Date()
    }
  ])
  const [inputMessage, setInputMessage] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef(null)
  const navigate = useNavigate()

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleLogout = async () => {
    try {
      await supabase.auth.signOut()
      localStorage.removeItem('user')
      navigate("/")
    } catch (error) {
      console.error("Error logging out:", error)
    }
  }

  const handleSendMessage = async (e) => {
    e.preventDefault()
    if (!inputMessage.trim() || isLoading) return

    const userMessage = {
      id: Date.now(),
      type: 'user',
      content: inputMessage,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInputMessage('')
    setIsLoading(true)

    // Simulate AI response (replace with actual AI integration)
    setTimeout(() => {
      const botResponse = {
        id: Date.now() + 1,
        type: 'bot',
        content: `I understand you're asking about: "${inputMessage}". This is a simulated response. In a real implementation.`,
        timestamp: new Date()
      }
      setMessages(prev => [...prev, botResponse])
      setIsLoading(false)
    }, 1500)
  }

  return (
    <>
      <style>
        {`
           * {
             margin: 0;
             padding: 0;
             box-sizing: border-box;
           }
           body, html {
             margin: 0;
             padding: 0;
             height: 100%;
             width: 100%;
             overflow: hidden;
           }
           @keyframes typing {
             0%, 60%, 100% {
               transform: translateY(0);
             }
             30% {
               transform: translateY(-10px);
             }
           }
         `}
      </style>
      <div style={styles.container}>
        {/* Header */}
        <div style={styles.header}>
          <div style={styles.headerContent}>
            <h1 style={styles.title}>Campus Assistant AI</h1>
            <button onClick={handleLogout} style={styles.logoutButton}>
              <FaSignOutAlt /> Logout
            </button>
          </div>
        </div>

        {/* Messages Container */}
        <div style={styles.messagesContainer}>
          {messages.map((message) => (
            <div key={message.id} style={message.type === 'user' ? styles.userMessage : styles.botMessage}>
              <div style={styles.messageContent}>
                <div style={styles.avatar}>
                  {message.type === 'user' ? <FaUser /> : <FaRobot />}
                </div>
                <div style={styles.messageText}>
                  {message.content}
                </div>
              </div>
              <div style={styles.timestamp}>
                {message.timestamp.toLocaleTimeString()}
              </div>
            </div>
          ))}

          {isLoading && (
            <div style={styles.botMessage}>
              <div style={styles.messageContent}>
                <div style={styles.avatar}>
                  <FaRobot />
                </div>
                <div style={styles.typingIndicator}>
                  <div style={styles.dot}></div>
                  <div style={styles.dot}></div>
                  <div style={styles.dot}></div>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Form */}
        <div style={styles.inputContainer}>
          <form onSubmit={handleSendMessage} style={styles.inputForm}>
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder="Type your message here..."
              style={styles.input}
              disabled={isLoading}
            />
            <button type="submit" style={styles.sendButton} disabled={isLoading || !inputMessage.trim()}>
              <FaPaperPlane />
            </button>
          </form>
        </div>
      </div>
    </>
  )
}

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    height: '100vh',
    width: '100vw',
    background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 50%, #0d2e0d 100%)',
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    margin: 0,
    padding: 0,
    overflow: 'hidden',
  },
  header: {
    background: 'rgba(0, 0, 0, 0.8)',
    backdropFilter: 'blur(10px)',
    borderBottom: '1px solid rgba(34, 197, 94, 0.3)',
    padding: '15px 20px',
    zIndex: 1000,
  },
  headerContent: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  title: {
    color: '#22c55e',
    fontSize: '24px',
    fontWeight: 'bold',
    textShadow: '0 0 10px rgba(34, 197, 94, 0.5)',
  },
  logoutButton: {
    background: 'rgba(220, 38, 38, 0.8)',
    color: 'white',
    border: 'none',
    padding: '10px 15px',
    borderRadius: '8px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '14px',
    transition: 'all 0.3s ease',
    backdropFilter: 'blur(5px)',
  },
  messagesContainer: {
    flex: 1,
    overflowY: 'auto',
    padding: '20px',
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  userMessage: {
    alignSelf: 'flex-end',
    maxWidth: '70%',
  },
  botMessage: {
    alignSelf: 'flex-start',
    maxWidth: '70%',
  },
  messageContent: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '12px',
    background: 'rgba(255, 255, 255, 0.1)',
    backdropFilter: 'blur(10px)',
    padding: '15px',
    borderRadius: '15px',
    border: '1px solid rgba(34, 197, 94, 0.2)',
    boxShadow: '0 4px 15px rgba(0, 0, 0, 0.3)',
  },
  avatar: {
    width: '35px',
    height: '35px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '16px',
    flexShrink: 0,
  },
  messageText: {
    color: 'white',
    fontSize: '16px',
    lineHeight: '1.5',
    flex: 1,
  },
  timestamp: {
    color: 'rgba(255, 255, 255, 0.6)',
    fontSize: '12px',
    marginTop: '5px',
    textAlign: 'right',
  },
  typingIndicator: {
    display: 'flex',
    gap: '4px',
    alignItems: 'center',
  },
  dot: {
    width: '8px',
    height: '8px',
    borderRadius: '50%',
    background: '#22c55e',
    animation: 'typing 1.4s infinite ease-in-out',
  },
  inputContainer: {
    background: 'rgba(0, 0, 0, 0.8)',
    backdropFilter: 'blur(10px)',
    borderTop: '1px solid rgba(34, 197, 94, 0.3)',
    padding: '20px',
  },
  inputForm: {
    display: 'flex',
    gap: '15px',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  input: {
    flex: 1,
    background: 'rgba(255, 255, 255, 0.1)',
    border: '2px solid rgba(34, 197, 94, 0.3)',
    borderRadius: '25px',
    padding: '15px 20px',
    color: 'white',
    fontSize: '16px',
    outline: 'none',
    backdropFilter: 'blur(5px)',
    transition: 'border-color 0.3s ease',
  },
  sendButton: {
    background: 'linear-gradient(135deg, #22c55e, #16a34a)',
    color: 'white',
    border: 'none',
    borderRadius: '50%',
    width: '60px',
    height: '60px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '18px',
    transition: 'all 0.3s ease',
    boxShadow: '0 4px 15px rgba(34, 197, 94, 0.3)',
  },
}

export default UserDashboard
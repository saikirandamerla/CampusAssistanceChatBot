import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  FaChartLine, FaUsers, FaComments, FaQuestionCircle, 
  FaPlus, FaEdit, FaTrash, FaSignOutAlt, FaRobot,
  FaCalendarAlt, FaTrophy
} from 'react-icons/fa';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('analytics');
  const [analytics, setAnalytics] = useState(null);
  const [faqs, setFaqs] = useState([]);
  const [newFaq, setNewFaq] = useState({
    category: 'General',
    question: '',
    answer: '',
    keywords: ''
  });
  const [editingFaq, setEditingFaq] = useState(null);
  const navigate = useNavigate();
  const BACKEND_URL = 'http://localhost:5000';

  useEffect(() => {
    if (activeTab === 'analytics') {
      fetchAnalytics();
    } else if (activeTab === 'faqs') {
      fetchFaqs();
    }
  }, [activeTab]);

  const fetchAnalytics = async () => {
    try {
      const res = await fetch(`${BACKEND_URL}/api/analytics`);
      if (res.ok) {
        const data = await res.json();
        setAnalytics(data);
      }
    } catch (error) {
      console.error('Error fetching analytics:', error);
    }
  };

  const fetchFaqs = async () => {
    try {
      const res = await fetch(`${BACKEND_URL}/api/faqs`);
      if (res.ok) {
        const data = await res.json();
        setFaqs(data);
      }
    } catch (error) {
      console.error('Error fetching FAQs:', error);
    }
  };

  const handleAddFaq = async () => {
    if (!newFaq.question || !newFaq.answer) {
      alert('Question and Answer are required!');
      return;
    }

    try {
      const res = await fetch(`${BACKEND_URL}/api/faqs`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newFaq)
      });

      if (res.ok) {
        alert('FAQ added successfully!');
        setNewFaq({ category: 'General', question: '', answer: '', keywords: '' });
        fetchFaqs();
      }
    } catch (error) {
      console.error('Error adding FAQ:', error);
      alert('Error adding FAQ. Make sure backend is running.');
    }
  };

  const handleUpdateFaq = async () => {
    if (!editingFaq) return;

    try {
      const res = await fetch(`${BACKEND_URL}/api/faqs/${editingFaq.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editingFaq)
      });

      if (res.ok) {
        alert('FAQ updated successfully!');
        setEditingFaq(null);
        fetchFaqs();
      }
    } catch (error) {
      console.error('Error updating FAQ:', error);
    }
  };

  const handleDeleteFaq = async (id) => {
    if (!confirm('Are you sure you want to delete this FAQ?')) return;

    try {
      const res = await fetch(`${BACKEND_URL}/api/faqs/${id}`, {
        method: 'DELETE'
      });

      if (res.ok) {
        alert('FAQ deleted successfully!');
        fetchFaqs();
      }
    } catch (error) {
      console.error('Error deleting FAQ:', error);
    }
  };

  const handleLogout = () => {
    navigate('/');
  };

  return (
    <div className="admin-container">
      {/* Header */}
      <header className="admin-header">
        <div className="header-left">
          <FaRobot className="header-icon" />
          <div>
            <div className="title">Admin Dashboard</div>
            <div className="subtitle">Campus Assistant Management</div>
          </div>
        </div>
        <button className="logout-btn" onClick={handleLogout}>
          <FaSignOutAlt /> Logout
        </button>
      </header>

      {/* Navigation Tabs */}
      <div className="nav-tabs">
        <button
          className={`tab ${activeTab === 'analytics' ? 'active' : ''}`}
          onClick={() => setActiveTab('analytics')}
        >
          <FaChartLine /> Analytics
        </button>
        <button
          className={`tab ${activeTab === 'faqs' ? 'active' : ''}`}
          onClick={() => setActiveTab('faqs')}
        >
          <FaQuestionCircle /> Manage FAQs
        </button>
        <button
          className={`tab ${activeTab === 'logs' ? 'active' : ''}`}
          onClick={() => setActiveTab('logs')}
        >
          <FaComments /> Chat Logs
        </button>
      </div>

      {/* Content Area */}
      <div className="admin-content">
        {activeTab === 'analytics' && (
          <div className="analytics-section">
            <h2>Analytics Overview</h2>
            
            {analytics ? (
              <>
                <div className="stats-grid">
                  <div className="stat-card">
                    <FaComments className="stat-icon" />
                    <div className="stat-value">{analytics.total_queries}</div>
                    <div className="stat-label">Total Queries</div>
                  </div>
                  <div className="stat-card">
                    <FaUsers className="stat-icon" />
                    <div className="stat-value">{analytics.unique_users}</div>
                    <div className="stat-label">Unique Users</div>
                  </div>
                  <div className="stat-card">
                    <FaTrophy className="stat-icon" />
                    <div className="stat-value">
                      {analytics.top_intents[0]?.intent || 'N/A'}
                    </div>
                    <div className="stat-label">Top Intent</div>
                  </div>
                  <div className="stat-card">
                    <FaCalendarAlt className="stat-icon" />
                    <div className="stat-value">
                      {analytics.queries_by_date.length}
                    </div>
                    <div className="stat-label">Active Days</div>
                  </div>
                </div>

                <div className="section-row">
                  <div className="section-box">
                    <h3>Top Intents</h3>
                    <div className="intents-list">
                      {analytics.top_intents.map((intent, idx) => (
                        <div key={idx} className="intent-item">
                          <span className="intent-name">{intent.intent}</span>
                          <span className="intent-count">{intent.count} queries</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="section-box">
                    <h3>Queries by Date (Last 7 Days)</h3>
                    <div className="queries-list">
                      {analytics.queries_by_date.map((item, idx) => (
                        <div key={idx} className="query-date-item">
                          <span className="date">{item.date}</span>
                          <div className="query-bar">
                            <div 
                              className="query-bar-fill" 
                              style={{width: `${(item.count / Math.max(...analytics.queries_by_date.map(q => q.count))) * 100}%`}}
                            />
                            <span className="query-count">{item.count}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="section-box full-width">
                  <h3>Recent Queries</h3>
                  <div className="recent-queries">
                    {analytics.recent_queries.slice(0, 10).map((query, idx) => (
                      <div key={idx} className="query-item">
                        <div className="query-text">
                          <strong>Q:</strong> {query.user_message}
                        </div>
                        <div className="query-response">
                          <strong>A:</strong> {query.bot_response.substring(0, 100)}...
                        </div>
                        <div className="query-meta">
                          <span className="query-time">{new Date(query.timestamp).toLocaleString()}</span>
                          <span className="query-intent">{query.intent}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            ) : (
              <div className="loading">Loading analytics...</div>
            )}
          </div>
        )}

        {activeTab === 'faqs' && (
          <div className="faqs-section">
            <h2>FAQ Management</h2>
            
            {/* Add New FAQ */}
            <div className="faq-form">
              <h3><FaPlus /> Add New FAQ</h3>
              <div className="form-grid">
                <select
                  value={newFaq.category}
                  onChange={(e) => setNewFaq({...newFaq, category: e.target.value})}
                  className="form-input"
                >
                  <option>General</option>
                  <option>Admissions</option>
                  <option>Academics</option>
                  <option>Facilities</option>
                  <option>Sports</option>
                  <option>Placements</option>
                  <option>Events</option>
                </select>
                <input
                  type="text"
                  placeholder="Keywords (comma-separated)"
                  value={newFaq.keywords}
                  onChange={(e) => setNewFaq({...newFaq, keywords: e.target.value})}
                  className="form-input"
                />
              </div>
              <input
                type="text"
                placeholder="Question"
                value={newFaq.question}
                onChange={(e) => setNewFaq({...newFaq, question: e.target.value})}
                className="form-input full"
              />
              <textarea
                placeholder="Answer"
                value={newFaq.answer}
                onChange={(e) => setNewFaq({...newFaq, answer: e.target.value})}
                className="form-textarea"
                rows="4"
              />
              <button className="btn-primary" onClick={handleAddFaq}>
                <FaPlus /> Add FAQ
              </button>
            </div>

            {/* Existing FAQs */}
            <div className="faqs-list">
              <h3>Existing FAQs ({faqs.length})</h3>
              {faqs.map((faq) => (
                <div key={faq.id} className="faq-item">
                  {editingFaq?.id === faq.id ? (
                    <div className="faq-edit">
                      <select
                        value={editingFaq.category}
                        onChange={(e) => setEditingFaq({...editingFaq, category: e.target.value})}
                        className="form-input"
                      >
                        <option>General</option>
                        <option>Admissions</option>
                        <option>Academics</option>
                        <option>Facilities</option>
                        <option>Sports</option>
                        <option>Placements</option>
                        <option>Events</option>
                      </select>
                      <input
                        type="text"
                        value={editingFaq.question}
                        onChange={(e) => setEditingFaq({...editingFaq, question: e.target.value})}
                        className="form-input full"
                      />
                      <textarea
                        value={editingFaq.answer}
                        onChange={(e) => setEditingFaq({...editingFaq, answer: e.target.value})}
                        className="form-textarea"
                        rows="3"
                      />
                      <input
                        type="text"
                        placeholder="Keywords"
                        value={editingFaq.keywords}
                        onChange={(e) => setEditingFaq({...editingFaq, keywords: e.target.value})}
                        className="form-input"
                      />
                      <div className="faq-actions">
                        <button className="btn-success" onClick={handleUpdateFaq}>Save</button>
                        <button className="btn-secondary" onClick={() => setEditingFaq(null)}>Cancel</button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="faq-header">
                        <span className="faq-category">{faq.category}</span>
                        <div className="faq-actions">
                          <button className="btn-icon" onClick={() => setEditingFaq(faq)}>
                            <FaEdit />
                          </button>
                          <button className="btn-icon delete" onClick={() => handleDeleteFaq(faq.id)}>
                            <FaTrash />
                          </button>
                        </div>
                      </div>
                      <div className="faq-question">{faq.question}</div>
                      <div className="faq-answer">{faq.answer}</div>
                      {faq.keywords && (
                        <div className="faq-keywords">
                          Keywords: {faq.keywords}
                        </div>
                      )}
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'logs' && (
          <div className="logs-section">
            <h2>Chat Logs</h2>
            {analytics?.recent_queries ? (
              <div className="logs-list">
                {analytics.recent_queries.map((log, idx) => (
                  <div key={idx} className="log-item">
                    <div className="log-header">
                      <span className="log-time">{new Date(log.timestamp).toLocaleString()}</span>
                      <span className="log-intent">{log.intent}</span>
                    </div>
                    <div className="log-message user">
                      <strong>User:</strong> {log.user_message}
                    </div>
                    <div className="log-message bot">
                      <strong>Bot:</strong> {log.bot_response}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="loading">No logs available</div>
            )}
          </div>
        )}
      </div>

      {/* Styles */}
      <style>{`
        * { margin: 0; padding: 0; box-sizing: border-box; }
        
        .admin-container {
          min-height: 100vh;
          background: linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%);
          color: white;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }

        .admin-header {
          background: linear-gradient(90deg, #000 0%, #1a1a1a 100%);
          padding: 18px 24px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom: 2px solid #00ff7f;
          box-shadow: 0 2px 10px rgba(0, 255, 127, 0.2);
        }

        .header-left {
          display: flex;
          align-items: center;
          gap: 15px;
        }

        .header-icon {
          font-size: 2rem;
          color: #00ff7f;
          animation: pulse 2s infinite;
        }

        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.6; }
        }

        .title {
          font-size: 1.4rem;
          font-weight: 700;
          color: #00ff7f;
        }

        .subtitle {
          font-size: 0.85rem;
          color: #aaa;
        }

        .logout-btn {
          background: linear-gradient(135deg, #dc2626 0%, #991b1b 100%);
          color: white;
          border: none;
          padding: 10px 20px;
          border-radius: 8px;
          cursor: pointer;
          font-size: 0.95rem;
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: 8px;
          transition: all 0.3s ease;
        }

        .logout-btn:hover {
          background: linear-gradient(135deg, #b91c1c 0%, #7f1d1d 100%);
          transform: translateY(-2px);
        }

        .nav-tabs {
          display: flex;
          background: #1a1a1a;
          border-bottom: 1px solid #2a2a2a;
          padding: 0 24px;
        }

        .tab {
          padding: 16px 24px;
          background: transparent;
          border: none;
          color: #888;
          cursor: pointer;
          font-size: 1rem;
          display: flex;
          align-items: center;
          gap: 8px;
          border-bottom: 3px solid transparent;
          transition: all 0.3s ease;
        }

        .tab:hover {
          color: #00ff7f;
          background: rgba(0, 255, 127, 0.05);
        }

        .tab.active {
          color: #00ff7f;
          border-bottom-color: #00ff7f;
        }

        .admin-content {
          padding: 24px;
          max-width: 1400px;
          margin: 0 auto;
        }

        h2 {
          color: #00ff7f;
          margin-bottom: 24px;
          font-size: 1.8rem;
        }

        h3 {
          color: #00ff7f;
          margin-bottom: 16px;
          font-size: 1.3rem;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 20px;
          margin-bottom: 32px;
        }

        .stat-card {
          background: linear-gradient(135deg, #1f1f1f 0%, #2a2a2a 100%);
          padding: 24px;
          border-radius: 12px;
          border: 1px solid #333;
          text-align: center;
          transition: all 0.3s ease;
        }

        .stat-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 8px 24px rgba(0, 255, 127, 0.2);
          border-color: #00ff7f;
        }

        .stat-icon {
          font-size: 2.5rem;
          color: #00ff7f;
          margin-bottom: 12px;
        }

        .stat-value {
          font-size: 2.5rem;
          font-weight: 700;
          color: #00ff7f;
          margin-bottom: 8px;
        }

        .stat-label {
          color: #aaa;
          font-size: 0.95rem;
        }

        .section-row {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
          gap: 20px;
          margin-bottom: 24px;
        }

        .section-box {
          background: linear-gradient(135deg, #1f1f1f 0%, #2a2a2a 100%);
          padding: 24px;
          border-radius: 12px;
          border: 1px solid #333;
        }

        .section-box.full-width {
          grid-column: 1 / -1;
        }

        .intents-list, .queries-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .intent-item {
          display: flex;
          justify-content: space-between;
          padding: 12px;
          background: #1a1a1a;
          border-radius: 8px;
          border-left: 3px solid #00ff7f;
        }

        .intent-name {
          color: #e0e0e0;
          font-weight: 600;
        }

        .intent-count {
          color: #00ff7f;
          font-size: 0.9rem;
        }

        .query-date-item {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .date {
          min-width: 100px;
          color: #aaa;
          font-size: 0.9rem;
        }

        .query-bar {
          flex: 1;
          height: 28px;
          background: #1a1a1a;
          border-radius: 6px;
          position: relative;
          overflow: hidden;
        }

        .query-bar-fill {
          height: 100%;
          background: linear-gradient(90deg, #00ff7f 0%, #00cc66 100%);
          transition: width 0.5s ease;
        }

        .query-count {
          position: absolute;
          right: 8px;
          top: 50%;
          transform: translateY(-50%);
          color: #000;
          font-weight: 600;
          font-size: 0.85rem;
        }

        .recent-queries, .logs-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .query-item, .log-item {
          background: #1a1a1a;
          padding: 16px;
          border-radius: 8px;
          border-left: 3px solid #00ff7f;
        }

        .query-text, .query-response {
          margin-bottom: 8px;
          line-height: 1.6;
        }

        .query-text {
          color: #e0e0e0;
        }

        .query-response {
          color: #aaa;
          font-size: 0.9rem;
        }

        .query-meta {
          display: flex;
          justify-content: space-between;
          margin-top: 12px;
          padding-top: 12px;
          border-top: 1px solid #2a2a2a;
        }

        .query-time {
          color: #666;
          font-size: 0.85rem;
        }

        .query-intent {
          background: rgba(0, 255, 127, 0.2);
          color: #00ff7f;
          padding: 4px 12px;
          border-radius: 12px;
          font-size: 0.8rem;
        }

        .faq-form {
          background: linear-gradient(135deg, #1f1f1f 0%, #2a2a2a 100%);
          padding: 24px;
          border-radius: 12px;
          margin-bottom: 32px;
          border: 1px solid #333;
        }

        .form-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
          margin-bottom: 16px;
        }

        .form-input, .form-textarea {
          width: 100%;
          padding: 12px 16px;
          background: #1a1a1a;
          border: 2px solid #2a2a2a;
          border-radius: 8px;
          color: white;
          font-size: 0.95rem;
          font-family: inherit;
          transition: all 0.3s ease;
        }

        .form-input.full {
          grid-column: 1 / -1;
          margin-bottom: 16px;
        }

        .form-input:focus, .form-textarea:focus {
          outline: none;
          border-color: #00ff7f;
          box-shadow: 0 0 0 3px rgba(0, 255, 127, 0.1);
        }

        .form-textarea {
          resize: vertical;
          margin-bottom: 16px;
        }

        .btn-primary {
          background: linear-gradient(135deg, #00ff7f 0%, #00cc66 100%);
          color: #000;
          border: none;
          padding: 12px 24px;
          border-radius: 8px;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 8px;
          transition: all 0.3s ease;
        }

        .btn-primary:hover {
          background: linear-gradient(135deg, #00e068 0%, #00b359 100%);
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0, 255, 127, 0.4);
        }

        .btn-success, .btn-secondary {
          padding: 8px 16px;
          border: none;
          border-radius: 6px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .btn-success {
          background: #00ff7f;
          color: #000;
        }

        .btn-secondary {
          background: #666;
          color: white;
        }

        .faqs-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .faq-item {
          background: linear-gradient(135deg, #1f1f1f 0%, #2a2a2a 100%);
          padding: 20px;
          border-radius: 12px;
          border: 1px solid #333;
        }

        .faq-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 12px;
        }

        .faq-category {
          background: rgba(0, 255, 127, 0.2);
          color: #00ff7f;
          padding: 4px 12px;
          border-radius: 12px;
          font-size: 0.85rem;
          font-weight: 600;
        }

        .faq-actions {
          display: flex;
          gap: 8px;
        }

        .btn-icon {
          background: transparent;
          border: 1px solid #00ff7f;
          color: #00ff7f;
          width: 36px;
          height: 36px;
          border-radius: 6px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;
        }

        .btn-icon:hover {
          background: #00ff7f;
          color: #000;
        }

        .btn-icon.delete {
          border-color: #dc2626;
          color: #dc2626;
        }

        .btn-icon.delete:hover {
          background: #dc2626;
          color: white;
        }

        .faq-question {
          font-size: 1.1rem;
          font-weight: 600;
          color: #e0e0e0;
          margin-bottom: 12px;
        }

        .faq-answer {
          color: #aaa;
          line-height: 1.6;
          margin-bottom: 12px;
        }

        .faq-keywords {
          font-size: 0.85rem;
          color: #666;
          font-style: italic;
        }

        .loading {
          text-align: center;
          padding: 40px;
          color: #888;
          font-size: 1.2rem;
        }

        .log-header {
          display: flex;
          justify-content: space-between;
          margin-bottom: 12px;
          padding-bottom: 8px;
          border-bottom: 1px solid #2a2a2a;
        }

        .log-time {
          color: #666;
          font-size: 0.85rem;
        }

        .log-intent {
          background: rgba(0, 255, 127, 0.2);
          color: #00ff7f;
          padding: 4px 12px;
          border-radius: 12px;
          font-size: 0.8rem;
        }

        .log-message {
          padding: 8px 0;
          line-height: 1.6;
        }

        .log-message.user {
          color: #e0e0e0;
        }

        .log-message.bot {
          color: #aaa;
        }
      `}</style>
    </div>
  );
}

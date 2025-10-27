from flask import Flask, request, jsonify
from flask_cors import CORS
import os
from dotenv import load_dotenv
import json
from datetime import datetime
import sqlite3
from chatbot_engine import CampusChatbot

load_dotenv()

app = Flask(__name__)
CORS(app)

# Initialize chatbot engine
chatbot = CampusChatbot()

# Database initialization
def init_db():
    conn = sqlite3.connect('campus_assistant.db')
    c = conn.cursor()
    
    # Chat logs table
    c.execute('''CREATE TABLE IF NOT EXISTS chat_logs
                 (id INTEGER PRIMARY KEY AUTOINCREMENT,
                  user_id TEXT,
                  user_message TEXT,
                  bot_response TEXT,
                  timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
                  intent TEXT,
                  confidence REAL)''')
    
    # FAQs table
    c.execute('''CREATE TABLE IF NOT EXISTS faqs
                 (id INTEGER PRIMARY KEY AUTOINCREMENT,
                  category TEXT,
                  question TEXT,
                  answer TEXT,
                  keywords TEXT,
                  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP)''')
    
    # Analytics table
    c.execute('''CREATE TABLE IF NOT EXISTS analytics
                 (id INTEGER PRIMARY KEY AUTOINCREMENT,
                  date DATE,
                  total_queries INTEGER DEFAULT 0,
                  unique_users INTEGER DEFAULT 0,
                  avg_response_time REAL,
                  top_intent TEXT)''')
    
    conn.commit()
    conn.close()

init_db()

@app.route('/api/chat', methods=['POST'])
def chat():
    """Handle chat messages"""
    try:
        data = request.json
        user_message = data.get('message', '')
        user_id = data.get('user_id', 'anonymous')
        
        if not user_message:
            return jsonify({'error': 'Message is required'}), 400
        
        # Get chatbot response
        response_data = chatbot.get_response(user_message)
        
        # Log to database
        conn = sqlite3.connect('campus_assistant.db')
        c = conn.cursor()
        c.execute('''INSERT INTO chat_logs 
                     (user_id, user_message, bot_response, intent, confidence)
                     VALUES (?, ?, ?, ?, ?)''',
                  (user_id, user_message, response_data['response'],
                   response_data['intent'], response_data['confidence']))
        conn.commit()
        conn.close()
        
        return jsonify({
            'response': response_data['response'],
            'intent': response_data['intent'],
            'confidence': response_data['confidence'],
            'suggestions': response_data.get('suggestions', [])
        })
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/faqs', methods=['GET'])
def get_faqs():
    """Get all FAQs"""
    try:
        category = request.args.get('category', None)
        
        conn = sqlite3.connect('campus_assistant.db')
        c = conn.cursor()
        
        if category:
            c.execute('SELECT * FROM faqs WHERE category = ? ORDER BY id DESC', (category,))
        else:
            c.execute('SELECT * FROM faqs ORDER BY category, id DESC')
        
        faqs = []
        for row in c.fetchall():
            faqs.append({
                'id': row[0],
                'category': row[1],
                'question': row[2],
                'answer': row[3],
                'keywords': row[4]
            })
        
        conn.close()
        return jsonify(faqs)
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/faqs', methods=['POST'])
def add_faq():
    """Add new FAQ (Admin only)"""
    try:
        data = request.json
        
        conn = sqlite3.connect('campus_assistant.db')
        c = conn.cursor()
        c.execute('''INSERT INTO faqs (category, question, answer, keywords)
                     VALUES (?, ?, ?, ?)''',
                  (data['category'], data['question'], data['answer'],
                   data.get('keywords', '')))
        conn.commit()
        faq_id = c.lastrowid
        conn.close()
        
        # Retrain chatbot with new FAQ
        chatbot.reload_knowledge_base()
        
        return jsonify({'id': faq_id, 'message': 'FAQ added successfully'})
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/faqs/<int:faq_id>', methods=['PUT'])
def update_faq(faq_id):
    """Update FAQ (Admin only)"""
    try:
        data = request.json
        
        conn = sqlite3.connect('campus_assistant.db')
        c = conn.cursor()
        c.execute('''UPDATE faqs 
                     SET category = ?, question = ?, answer = ?, keywords = ?,
                         updated_at = CURRENT_TIMESTAMP
                     WHERE id = ?''',
                  (data['category'], data['question'], data['answer'],
                   data.get('keywords', ''), faq_id))
        conn.commit()
        conn.close()
        
        chatbot.reload_knowledge_base()
        
        return jsonify({'message': 'FAQ updated successfully'})
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/faqs/<int:faq_id>', methods=['DELETE'])
def delete_faq(faq_id):
    """Delete FAQ (Admin only)"""
    try:
        conn = sqlite3.connect('campus_assistant.db')
        c = conn.cursor()
        c.execute('DELETE FROM faqs WHERE id = ?', (faq_id,))
        conn.commit()
        conn.close()
        
        chatbot.reload_knowledge_base()
        
        return jsonify({'message': 'FAQ deleted successfully'})
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/analytics', methods=['GET'])
def get_analytics():
    """Get chatbot analytics (Admin only)"""
    try:
        conn = sqlite3.connect('campus_assistant.db')
        c = conn.cursor()
        
        # Total queries
        c.execute('SELECT COUNT(*) FROM chat_logs')
        total_queries = c.fetchone()[0]
        
        # Unique users
        c.execute('SELECT COUNT(DISTINCT user_id) FROM chat_logs')
        unique_users = c.fetchone()[0]
        
        # Top intents
        c.execute('''SELECT intent, COUNT(*) as count 
                     FROM chat_logs 
                     WHERE intent IS NOT NULL
                     GROUP BY intent 
                     ORDER BY count DESC 
                     LIMIT 5''')
        top_intents = [{'intent': row[0], 'count': row[1]} for row in c.fetchall()]
        
        # Recent queries
        c.execute('''SELECT user_message, bot_response, timestamp, intent 
                     FROM chat_logs 
                     ORDER BY timestamp DESC 
                     LIMIT 20''')
        recent_queries = []
        for row in c.fetchall():
            recent_queries.append({
                'user_message': row[0],
                'bot_response': row[1],
                'timestamp': row[2],
                'intent': row[3]
            })
        
        # Queries by date (last 7 days)
        c.execute('''SELECT DATE(timestamp) as date, COUNT(*) as count
                     FROM chat_logs
                     WHERE timestamp >= datetime('now', '-7 days')
                     GROUP BY DATE(timestamp)
                     ORDER BY date''')
        queries_by_date = [{'date': row[0], 'count': row[1]} for row in c.fetchall()]
        
        conn.close()
        
        return jsonify({
            'total_queries': total_queries,
            'unique_users': unique_users,
            'top_intents': top_intents,
            'recent_queries': recent_queries,
            'queries_by_date': queries_by_date
        })
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({'status': 'healthy', 'timestamp': datetime.now().isoformat()})

if __name__ == '__main__':
    print("🚀 Campus Assistant Chatbot Backend Starting...")
    print("📊 Database initialized")
    print("🤖 Chatbot engine ready")
    app.run(debug=True, port=5000, host='0.0.0.0')

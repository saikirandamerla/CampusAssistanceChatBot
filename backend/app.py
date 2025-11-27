from flask import Flask, request, jsonify
from flask_cors import CORS
import os
from dotenv import load_dotenv
import json
from datetime import datetime
import sqlite3
import hashlib
import secrets
from chatbot_engine import CampusChatbot

load_dotenv()

app = Flask(__name__)
CORS(app, resources={r"/api/*": {"origins": "*"}})

# Initialize chatbot engine
chatbot = CampusChatbot()

# Password hashing functions
def hash_password(password):
    """Hash password using SHA-256"""
    return hashlib.sha256(password.encode()).hexdigest()

def verify_password(password, password_hash):
    """Verify password against hash"""
    return hash_password(password) == password_hash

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
    
    # Users table for authentication
    c.execute('''CREATE TABLE IF NOT EXISTS users
                 (id INTEGER PRIMARY KEY AUTOINCREMENT,
                  user_id TEXT UNIQUE NOT NULL,
                  email TEXT UNIQUE NOT NULL,
                  password_hash TEXT NOT NULL,
                  name TEXT,
                  role TEXT DEFAULT 'student',
                  roll_number TEXT,
                  department TEXT,
                  year INTEGER,
                  phone TEXT,
                  security_question TEXT,
                  security_answer TEXT,
                  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                  last_login DATETIME,
                  is_active INTEGER DEFAULT 1)''')
    
    # Student marks table
    c.execute('''CREATE TABLE IF NOT EXISTS student_marks
                 (id INTEGER PRIMARY KEY AUTOINCREMENT,
                  subject_code TEXT,
                  subject_name TEXT,
                  assignment1 INTEGER,
                  assignment2 INTEGER,
                  quiz1 INTEGER,
                  quiz2 INTEGER,
                  mid1 INTEGER,
                  mid2 INTEGER,
                  total INTEGER,
                  user_id TEXT DEFAULT 'demo_student',
                  created_at DATETIME DEFAULT CURRENT_TIMESTAMP)''')
    
    # Insert demo users
    c.execute('SELECT COUNT(*) FROM users')
    if c.fetchone()[0] == 0:
        demo_users = [
            ('23951A62B0', '23951A62B0@iare.ac.in', hash_password('123456'), 'Student B0', 'student', '23951A62B0', 'CSE', 3, '9876543210', 'What is your favorite color?', hash_password('blue')),
            ('23951A62B9', '23951A62B9@iare.ac.in', hash_password('123654'), 'Student B9', 'student', '23951A62B9', 'CSE', 3, '9876543211', 'What is your pet name?', hash_password('buddy')),
            ('23951A6274', '23951A6274@iare.ac.in', hash_password('123654'), 'Student 74', 'student', '23951A6274', 'CSE', 3, '9876543281', 'What is your city?', hash_password('hyderabad')),
            ('iaredemo', 'iaredemo@iare.ac.in', hash_password('iaredemo'), 'IARE Demo User', 'student', 'DEMO001', 'CSE', 2, '9876543212', 'What is your college?', hash_password('iare')),
            ('admin_user', 'admin@iare.ac.in', hash_password('admin123'), 'Admin User', 'admin', None, 'Administration', None, '9876543213', 'What is your role?', hash_password('admin'))
        ]
        c.executemany('''INSERT INTO users 
                        (user_id, email, password_hash, name, role, roll_number, department, year, phone, security_question, security_answer)
                        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)''', demo_users)
    
    # Insert sample marks data
    c.execute('SELECT COUNT(*) FROM student_marks')
    if c.fetchone()[0] == 0:
        sample_marks = [
            ('ACSD19', 'Data Mining and Machine Learning', 3, 5, 5, 8, 5, 2, 28, '23951A62B0'),
            ('ACSD14', 'Web System Engineering', 7, 3, 5, 5, 5, 5, 30, '23951A62B0'),
            ('ACSD21', 'Artificial Intelligence', 8, 4, 4, 6, 4, 4, 30, '23951A62B0'),
            ('ACCD04', 'Information Security Management', 5, 4, 4, 6, 4, 5, 28, '23951A62B0'),
            ('ACCD08', 'Principles of IoT', 1, 5, 5, 3, 5, 4, 23, '23951A62B0')
        ]
        c.executemany('''INSERT INTO student_marks 
                        (subject_code, subject_name, assignment1, assignment2, quiz1, quiz2, mid1, mid2, total, user_id)
                        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)''', sample_marks)
    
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

@app.route('/api/auth/login', methods=['POST'])
def login():
    """User login endpoint"""
    try:
        data = request.json
        email = data.get('email', '').strip()
        password = data.get('password', '')
        
        if not email or not password:
            return jsonify({'error': 'Email and password are required'}), 400
        
        conn = sqlite3.connect('campus_assistant.db')
        c = conn.cursor()
        c.execute('SELECT * FROM users WHERE email = ?', (email,))
        user = c.fetchone()
        
        if not user:
            conn.close()
            return jsonify({'error': 'Invalid email or password'}), 401
        
        # Verify password
        if not verify_password(password, user[3]):
            conn.close()
            return jsonify({'error': 'Invalid email or password'}), 401
        
        # Check if user is active
        if user[14] != 1:
            conn.close()
            return jsonify({'error': 'Account is deactivated'}), 403
        
        # Update last login
        c.execute('UPDATE users SET last_login = ? WHERE id = ?', 
                  (datetime.now(), user[0]))
        conn.commit()
        conn.close()
        
        # Return user data (without password hash)
        return jsonify({
            'success': True,
            'user': {
                'id': user[0],
                'user_id': user[1],
                'email': user[2],
                'name': user[4],
                'role': user[5],
                'roll_number': user[6],
                'department': user[7],
                'year': user[8],
                'phone': user[9]
            }
        }), 200
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/auth/register', methods=['POST'])
def register():
    """User registration endpoint"""
    try:
        data = request.json
        user_id = data.get('user_id', '').strip()
        email = data.get('email', '').strip()
        password = data.get('password', '')
        name = data.get('name', '').strip()
        roll_number = data.get('roll_number', '').strip()
        department = data.get('department', '').strip()
        year = data.get('year')
        phone = data.get('phone', '').strip()
        
        # Validation
        if not user_id or not email or not password or not name:
            return jsonify({'error': 'User ID, email, password, and name are required'}), 400
        
        if not email.endswith('@iare.ac.in'):
            return jsonify({'error': 'Please use IARE college email'}), 400
        
        if len(password) < 6:
            return jsonify({'error': 'Password must be at least 6 characters'}), 400
        
        # Validate user_id format (alphanumeric and underscore only)
        if not user_id.replace('_', '').isalnum():
            return jsonify({'error': 'User ID can only contain letters, numbers, and underscores'}), 400
        
        conn = sqlite3.connect('campus_assistant.db')
        c = conn.cursor()
        
        # Check if email already exists
        c.execute('SELECT id FROM users WHERE email = ?', (email,))
        if c.fetchone():
            conn.close()
            return jsonify({'error': 'Email already registered'}), 409
        
        # Check if user_id already exists
        c.execute('SELECT id FROM users WHERE user_id = ?', (user_id,))
        if c.fetchone():
            conn.close()
            return jsonify({'error': 'User ID already taken'}), 409
        
        # Insert new user
        password_hash = hash_password(password)
        c.execute('''INSERT INTO users 
                    (user_id, email, password_hash, name, role, roll_number, department, year, phone)
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)''',
                  (user_id, email, password_hash, name, 'student', roll_number, department, year, phone))
        
        conn.commit()
        user_db_id = c.lastrowid
        conn.close()
        
        return jsonify({
            'success': True,
            'message': 'Registration successful',
            'user': {
                'id': user_db_id,
                'user_id': user_id,
                'email': email,
                'name': name,
                'role': 'student',
                'roll_number': roll_number,
                'department': department,
                'year': year,
                'phone': phone
            }
        }), 201
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/auth/forgot-password', methods=['POST'])
def forgot_password():
    """Check if email exists and return security question"""
    try:
        data = request.json
        email = data.get('email', '').strip()
        
        if not email:
            return jsonify({'error': 'Email is required'}), 400
        
        conn = sqlite3.connect('campus_assistant.db')
        c = conn.cursor()
        c.execute('SELECT security_question FROM users WHERE email = ?', (email,))
        user = c.fetchone()
        conn.close()
        
        if not user:
            return jsonify({'error': 'Email not found'}), 404
        
        if not user[0]:
            return jsonify({'error': 'No security question set for this account'}), 400
        
        return jsonify({
            'success': True,
            'security_question': user[0]
        }), 200
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/auth/verify-answer', methods=['POST'])
def verify_answer():
    """Verify security answer and allow password reset"""
    try:
        data = request.json
        email = data.get('email', '').strip()
        answer = data.get('answer', '').strip()
        
        if not email or not answer:
            return jsonify({'error': 'Email and answer are required'}), 400
        
        conn = sqlite3.connect('campus_assistant.db')
        c = conn.cursor()
        c.execute('SELECT security_answer FROM users WHERE email = ?', (email,))
        user = c.fetchone()
        conn.close()
        
        if not user:
            return jsonify({'error': 'Email not found'}), 404
        
        # Verify answer
        if not verify_password(answer, user[0]):
            return jsonify({'error': 'Incorrect answer'}), 401
        
        return jsonify({
            'success': True,
            'message': 'Answer verified successfully'
        }), 200
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/auth/reset-password', methods=['POST'])
def reset_password():
    """Reset user password after security verification"""
    try:
        data = request.json
        email = data.get('email', '').strip()
        new_password = data.get('new_password', '')
        
        if not email or not new_password:
            return jsonify({'error': 'Email and new password are required'}), 400
        
        if len(new_password) < 6:
            return jsonify({'error': 'Password must be at least 6 characters'}), 400
        
        conn = sqlite3.connect('campus_assistant.db')
        c = conn.cursor()
        
        # Update password
        new_password_hash = hash_password(new_password)
        c.execute('UPDATE users SET password_hash = ? WHERE email = ?', 
                  (new_password_hash, email))
        
        if c.rowcount == 0:
            conn.close()
            return jsonify({'error': 'Email not found'}), 404
        
        conn.commit()
        conn.close()
        
        return jsonify({
            'success': True,
            'message': 'Password reset successfully'
        }), 200
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/marks', methods=['GET'])
def get_marks():
    """Get student marks"""
    try:
        user_id = request.args.get('user_id', '23951A62B0')
        
        conn = sqlite3.connect('campus_assistant.db')
        c = conn.cursor()
        c.execute('''SELECT subject_code, subject_name, assignment1, assignment2, 
                     quiz1, quiz2, mid1, mid2, total 
                     FROM student_marks WHERE user_id = ?''', (user_id,))
        
        marks = []
        for row in c.fetchall():
            marks.append({
                'subject_code': row[0],
                'subject_name': row[1],
                'assignment1': row[2],
                'assignment2': row[3],
                'quiz1': row[4],
                'quiz2': row[5],
                'mid1': row[6],
                'mid2': row[7],
                'total': row[8]
            })
        
        conn.close()
        return jsonify(marks)
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/users', methods=['GET'])
def get_users():
    """Get all registered users (Admin only)"""
    try:
        conn = sqlite3.connect('campus_assistant.db')
        c = conn.cursor()
        c.execute('''SELECT id, user_id, email, name, role, roll_number, 
                     department, year, phone, created_at, last_login, is_active 
                     FROM users ORDER BY created_at DESC''')
        
        users = []
        for row in c.fetchall():
            users.append({
                'id': row[0],
                'user_id': row[1],
                'email': row[2],
                'name': row[3],
                'role': row[4],
                'roll_number': row[5],
                'department': row[6],
                'year': row[7],
                'phone': row[8],
                'created_at': row[9],
                'last_login': row[10],
                'is_active': row[11]
            })
        
        conn.close()
        return jsonify(users)
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

def verify_pin():
    """Verify PIN before starting the server"""
    # Default PIN - you can change this or load from environment variable
    CORRECT_PIN = os.getenv('SERVER_PIN', '1510')
    
    print("\n" + "="*60)
    print("🔐 CAMPUS ASSISTANT CHATBOT - SERVER AUTHENTICATION")
    print("="*60)
    
    max_attempts = 3
    attempts = 0
    
    while attempts < max_attempts:
        try:
            pin = input(f"\n🔑 Enter PIN to start server (Attempt {attempts + 1}/{max_attempts}): ").strip()
            
            if pin == CORRECT_PIN:
                print("\n✅ PIN Verified Successfully!")
                print("="*60)
                return True
            else:
                attempts += 1
                remaining = max_attempts - attempts
                if remaining > 0:
                    print(f"❌ Incorrect PIN! {remaining} attempt(s) remaining.")
                else:
                    print("\n❌ Maximum attempts exceeded. Access denied!")
                    print("="*60)
                    return False
        except KeyboardInterrupt:
            print("\n\n⚠️  Server startup cancelled by user.")
            print("="*60)
            return False
        except Exception as e:
            print(f"\n⚠️  Error: {e}")
            return False
    
    return False

if __name__ == '__main__':
    # Verify PIN before starting server
    if not verify_pin():
        print("\n🚫 Server startup aborted due to authentication failure.\n")
        exit(1)
    
    print("\n🚀 Campus Assistant Chatbot Backend Starting...")
    print("📊 Database initialized")
    print("🤖 Chatbot engine ready")
    print("🌐 Server running at http://localhost:5000")
    print("="*60 + "\n")
    app.run(debug=True, port=5000, host='0.0.0.0')

import re
import json
import sqlite3
from datetime import datetime
from difflib import SequenceMatcher
import random

class CampusChatbot:
    def __init__(self):
        self.intents = self.load_intents()
        self.knowledge_base = self.load_knowledge_base()
        
    def load_intents(self):
        """Load intent patterns and responses"""
        return {
            'greeting': {
                'patterns': ['hi', 'hello', 'hey', 'good morning', 'good afternoon', 'good evening'],
                'responses': [
                    "Hello! I'm your Campus Assistant. How can I help you today?",
                    "Hi there! Welcome to Campus Assistant. What would you like to know?",
                    "Hey! I'm here to help with campus information. What's your question?"
                ]
            },
            'about_bot': {
                'patterns': ['who are you', 'what are you', 'tell me about yourself', 'about you', 'introduce yourself', 'what can you do', 'your purpose', 'help me', 'what do you know'],
                'responses': [
                    """👋 Hello! I'm the **Campus Assistant AI Chatbot** for IARE (Institute of Aeronautical Engineering).

🤖 **About Me:**
• I'm an AI-powered virtual assistant designed to help students, faculty, and visitors
• Available 24/7 to answer your campus-related questions
• Powered by Natural Language Processing to understand your queries

📚 **What I Can Help You With:**

1️⃣ **Admissions** - Application process, eligibility, deadlines, entrance exams
2️⃣ **Placements** - Job statistics, top recruiters, training programs
3️⃣ **Academics** - Exam schedules, results, credits, timetables
4️⃣ **Hostel & Accommodation** - Facilities, fees, application process
5️⃣ **Library** - Hours, resources, book issuing, digital library
6️⃣ **Fees & Scholarships** - Tuition fees, payment, financial aid
7️⃣ **Events & Activities** - Fests, workshops, competitions, seminars
8️⃣ **Faculty & Departments** - Contact info, consultation hours
9️⃣ **Transport** - Bus routes, timings, fees
🔟 **WiFi & IT** - Network access, login issues, helpdesk
1️⃣1️⃣ **Labs & Facilities** - Lab hours, equipment, sports facilities
1️⃣2️⃣ **Contact Info** - Phone numbers, email addresses, office locations
1️⃣3️⃣ **General Info** - College timings, holidays, policies

💡 **How to Use Me:**
• Just type your question naturally (e.g., "What are the library hours?")
• I'll detect what you're asking about and provide accurate information
• You can also click on suggested questions below the chat

🎯 **My Goal:**
To make campus information easily accessible and save your time by providing instant, accurate answers!

Try asking me something like:
• "Tell me about admissions"
• "What are placement statistics?"
• "Library hours?"
• "How to apply for hostel?"

I'm here to help! What would you like to know? 😊""",
                    """🤖 **I'm Your Campus Assistant AI!**

Built specifically for IARE to provide 24/7 campus support.

**My Capabilities:**
✅ Answer questions about admissions, placements, academics
✅ Provide information on hostel, library, and campus facilities
✅ Help with exam schedules, fees, and scholarships
✅ Guide you about events, transport, and contact details
✅ Understand natural language - talk to me like a human!

**What Makes Me Special:**
🧠 Smart AI that learns and improves
⚡ Instant responses - no waiting
🎯 Accurate campus-specific information
💬 Friendly and easy to talk to
📊 Backed by a comprehensive knowledge base

**I'm powered by:**
• Natural Language Processing (NLP)
• Pattern matching algorithms
• Campus knowledge database
• Google Gemini AI (for complex queries)

Ask me anything about campus - I'm here to help! 🚀"""
                ]
            },
            'admission': {
                'patterns': ['admission', 'admissions', 'apply', 'application', 'how to join', 'enrollment', 'entrance'],
                'responses': [
                    "For admissions, you can visit the admissions office or apply online through our portal. Key dates: Applications open in May, entrance exams in June.",
                    "Admission process includes: 1) Online application 2) Entrance exam 3) Counseling 4) Document verification. Visit admissions.iare.ac.in for details."
                ]
            },
            'placements': {
                'patterns': ['placement', 'placements', 'job', 'career', 'recruitment', 'companies', 'package'],
                'responses': [
                    "Our placement cell has partnerships with 200+ companies. Average package: 6 LPA, Highest: 32 LPA. Training programs start from 3rd year.",
                    "Placement highlights: Top recruiters include TCS, Infosys, Amazon, Microsoft. Contact: placements@iare.ac.in"
                ]
            },
            'hostel': {
                'patterns': ['hostel', 'accommodation', 'room', 'mess', 'food', 'stay'],
                'responses': [
                    "Hostel facilities: Separate boys and girls hostels, 24/7 security, WiFi, gym, mess with quality food. Fees: ₹80,000/year.",
                    "Hostel amenities include AC/Non-AC rooms, laundry, recreation room, and medical facilities. Apply through student portal."
                ]
            },
            'exam': {
                'patterns': ['exam', 'examination', 'test', 'semester', 'marks', 'results', 'grade'],
                'responses': [
                    "Exam schedule is published 2 weeks in advance. Mid-term: 30%, End-sem: 70%. Results declared within 2 weeks of exams.",
                    "Check your exam timetable on the student portal. Carry your ID card and hall ticket. No electronic devices allowed."
                ]
            },
            'library': {
                'patterns': ['library', 'book', 'books', 'reading', 'study material', 'digital library'],
                'responses': [
                    "Library hours: 8 AM - 8 PM. Access to 50,000+ books, e-journals, and digital resources. Use your student ID to issue books.",
                    "Central library offers study halls, digital library, and research facilities. Maximum 5 books for 15 days."
                ]
            },
            'fee': {
                'patterns': ['fee', 'fees', 'tuition', 'payment', 'cost', 'expense', 'scholarship'],
                'responses': [
                    "Tuition fee: ₹1,20,000/year. Payment in 2 installments. Scholarships available based on merit and need.",
                    "Fee structure includes tuition, lab fees, library fees. Payment online via student portal. Contact accounts@iare.ac.in"
                ]
            },
            'event': {
                'patterns': ['event', 'events', 'fest', 'cultural', 'technical', 'sports', 'competition'],
                'responses': [
                    "Upcoming events: Tech fest 'Technozion' in March, Cultural fest 'Spectra' in February. Check notice board for registrations.",
                    "Regular events include workshops, seminars, guest lectures. Follow our social media for latest updates."
                ]
            },
            'faculty': {
                'patterns': ['faculty', 'professor', 'teacher', 'hod', 'department', 'staff'],
                'responses': [
                    "Contact your HOD through department office. Faculty consultation hours: 4-5 PM daily. Email format: name@iare.ac.in",
                    "Faculty profiles available on college website. For queries, contact respective department offices."
                ]
            },
            'timetable': {
                'patterns': ['timetable', 'schedule', 'class', 'classes', 'timing', 'time table'],
                'responses': [
                    "Class timings: 9 AM - 4:30 PM. Check your timetable on student portal or department notice board.",
                    "Timetable is published at start of semester. Download from portal or check with class representative."
                ]
            },
            'transport': {
                'patterns': ['bus', 'transport', 'transportation', 'route', 'travel', 'shuttle'],
                'responses': [
                    "College buses available from major areas. Route details and timings on transport section of website.",
                    "Bus facility covers 20+ routes. Annual bus fee: ₹15,000. Contact transport office for routes."
                ]
            },
            'wifi': {
                'patterns': ['wifi', 'internet', 'connection', 'network', 'login'],
                'responses': [
                    "WiFi available across campus. Username: Student ID, Password: Default is DOB. Contact IT helpdesk for issues.",
                    "WiFi SSIDs: IARE-Student, IARE-Faculty. For connection issues, mail: ithelpdesk@iare.ac.in"
                ]
            },
            'lab': {
                'patterns': ['lab', 'laboratory', 'computer lab', 'workshop', 'practical'],
                'responses': [
                    "Labs open: 9 AM - 5 PM. Specialized labs for CSE, ECE, EEE, MECH. Lab equipment access with supervisor.",
                    "Lab rules: Maintain cleanliness, handle equipment carefully, follow safety protocols. Report damages immediately."
                ]
            },
            'contact': {
                'patterns': ['contact', 'phone', 'email', 'address', 'reach', 'call'],
                'responses': [
                    "Main Office: 040-2345678, Email: info@iare.ac.in, Address: IARE, Dundigal, Hyderabad - 500043",
                    "Admissions: 040-2345679, Accounts: 040-2345680, Principal: principal@iare.ac.in"
                ]
            }
        }
    
    def load_knowledge_base(self):
        """Load FAQs from database"""
        try:
            conn = sqlite3.connect('campus_assistant.db')
            c = conn.cursor()
            c.execute('SELECT question, answer, keywords FROM faqs')
            knowledge = []
            for row in c.fetchall():
                knowledge.append({
                    'question': row[0],
                    'answer': row[1],
                    'keywords': row[2].split(',') if row[2] else []
                })
            conn.close()
            return knowledge
        except:
            return []
    
    def reload_knowledge_base(self):
        """Reload knowledge base after updates"""
        self.knowledge_base = self.load_knowledge_base()
    
    def preprocess_text(self, text):
        """Clean and normalize input text"""
        text = text.lower().strip()
        text = re.sub(r'[^\w\s]', '', text)
        return text
    
    def calculate_similarity(self, text1, text2):
        """Calculate similarity between two strings"""
        return SequenceMatcher(None, text1, text2).ratio()
    
    def detect_intent(self, user_message):
        """Detect user intent from message"""
        preprocessed = self.preprocess_text(user_message)
        
        best_match = None
        best_score = 0.0
        
        # Check against intent patterns
        for intent_name, intent_data in self.intents.items():
            for pattern in intent_data['patterns']:
                if pattern in preprocessed:
                    score = len(pattern) / len(preprocessed) if preprocessed else 0
                    if score > best_score:
                        best_score = score
                        best_match = intent_name
        
        # Check against knowledge base
        for kb_item in self.knowledge_base:
            similarity = self.calculate_similarity(
                preprocessed,
                self.preprocess_text(kb_item['question'])
            )
            
            # Check keywords
            for keyword in kb_item['keywords']:
                if keyword.lower() in preprocessed:
                    similarity += 0.2
            
            if similarity > best_score and similarity > 0.5:
                best_score = similarity
                best_match = 'knowledge_base'
        
        confidence = min(best_score * 1.5, 1.0)
        
        return best_match, confidence
    
    def get_response(self, user_message):
        """Generate response for user message"""
        intent, confidence = self.detect_intent(user_message)
        
        response = ""
        suggestions = []
        
        if confidence < 0.3:
            # Low confidence - provide default response
            response = "I'm not sure I understood that correctly. Could you please rephrase? You can ask me about:\n\n"
            response += "• Admissions & Applications\n• Placements & Careers\n• Hostel & Accommodation\n"
            response += "• Exams & Results\n• Library & Resources\n• Events & Activities\n• Fees & Scholarships"
            
            suggestions = ['Admission process', 'Placement statistics', 'Hostel facilities', 'Library hours']
        
        elif intent == 'knowledge_base':
            # Match from knowledge base
            preprocessed = self.preprocess_text(user_message)
            best_match = None
            best_similarity = 0
            
            for kb_item in self.knowledge_base:
                similarity = self.calculate_similarity(
                    preprocessed,
                    self.preprocess_text(kb_item['question'])
                )
                
                for keyword in kb_item['keywords']:
                    if keyword.lower() in preprocessed:
                        similarity += 0.2
                
                if similarity > best_similarity:
                    best_similarity = similarity
                    best_match = kb_item
            
            if best_match:
                response = best_match['answer']
            else:
                response = "I found some information but I'm not entirely sure. Please contact the administrative office for accurate information."
        
        else:
            # Intent matched - get response
            if intent in self.intents:
                responses = self.intents[intent]['responses']
                response = random.choice(responses)
                
                # Add related suggestions
                related_intents = [k for k in self.intents.keys() if k != intent][:3]
                suggestions = [self.intents[k]['patterns'][0].title() + ' info' for k in related_intents]
        
        return {
            'response': response,
            'intent': intent if intent else 'unknown',
            'confidence': round(confidence, 2),
            'suggestions': suggestions
        }

# Initialize some default FAQs
def init_default_faqs():
    """Initialize database with default FAQs"""
    default_faqs = [
        {
            'category': 'General',
            'question': 'What is the college timing?',
            'answer': 'College timings are from 9:00 AM to 4:30 PM on regular days. Labs may extend till 5:30 PM.',
            'keywords': 'timing,hours,schedule,time'
        },
        {
            'category': 'Admissions',
            'question': 'What are the eligibility criteria for B.Tech admission?',
            'answer': 'For B.Tech: Minimum 60% in 10+2 with Physics, Chemistry, and Mathematics. Valid entrance exam score (JEE/State CET) required.',
            'keywords': 'eligibility,btech,requirements,criteria'
        },
        {
            'category': 'Academics',
            'question': 'How many credits are required for graduation?',
            'answer': 'Total 160 credits required for B.Tech graduation. This includes core courses, electives, lab work, and project.',
            'keywords': 'credits,graduation,degree,requirements'
        },
        {
            'category': 'Facilities',
            'question': 'Does campus have medical facilities?',
            'answer': 'Yes, we have a medical center with qualified doctors and nursing staff. Available 9 AM - 5 PM. Emergency services 24/7.',
            'keywords': 'medical,health,doctor,hospital,emergency'
        },
        {
            'category': 'Sports',
            'question': 'What sports facilities are available?',
            'answer': 'We have facilities for Cricket, Football, Basketball, Volleyball, Tennis, Badminton, and Indoor games. Gym available with modern equipment.',
            'keywords': 'sports,games,gym,fitness,athletics'
        }
    ]
    
    try:
        conn = sqlite3.connect('campus_assistant.db')
        c = conn.cursor()
        
        # Check if FAQs already exist
        c.execute('SELECT COUNT(*) FROM faqs')
        count = c.fetchone()[0]
        
        if count == 0:
            for faq in default_faqs:
                c.execute('''INSERT INTO faqs (category, question, answer, keywords)
                             VALUES (?, ?, ?, ?)''',
                          (faq['category'], faq['question'], faq['answer'], faq['keywords']))
            conn.commit()
            print("✅ Default FAQs initialized")
        
        conn.close()
    except Exception as e:
        print(f"Error initializing FAQs: {e}")

if __name__ == "__main__":
    init_default_faqs()
    chatbot = CampusChatbot()
    
    # Test the chatbot
    test_messages = [
        "Hello",
        "Tell me about admissions",
        "What are the placement statistics?",
        "Library hours?",
        "How to apply for hostel?"
    ]
    
    print("\n🤖 Testing Chatbot Engine\n" + "="*50)
    for msg in test_messages:
        print(f"\n👤 User: {msg}")
        response = chatbot.get_response(msg)
        print(f"🤖 Bot: {response['response']}")
        print(f"   Intent: {response['intent']} (Confidence: {response['confidence']})")

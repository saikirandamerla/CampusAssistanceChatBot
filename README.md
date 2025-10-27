# 🤖 AI-Powered Campus Assistance Chatbot

<div align="center">

![Campus Assistant](https://img.shields.io/badge/Campus-Assistant-00ff7f?style=for-the-badge)
![Python](https://img.shields.io/badge/Python-3.8+-blue?style=for-the-badge&logo=python)
![React](https://img.shields.io/badge/React-19.1-61DAFB?style=for-the-badge&logo=react)
![Flask](https://img.shields.io/badge/Flask-3.0-000000?style=for-the-badge&logo=flask)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

**An intelligent conversational agent designed for educational institutions**

[Features](#features) • [Installation](#installation) • [Usage](#usage) • [API Documentation](#api-documentation) • [Screenshots](#screenshots)

</div>

---

## 📋 Table of Contents

- [Overview](#overview)
- [Problem Statement](#problem-statement)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Installation & Setup](#installation--setup)
- [Usage](#usage)
- [API Documentation](#api-documentation)
- [Admin Dashboard](#admin-dashboard)
- [Future Enhancements](#future-enhancements)
- [Contributing](#contributing)
- [License](#license)

---

## 🎯 Overview

The **AI-Powered Campus Assistance Chatbot** is an intelligent conversational agent designed to help students, faculty, and visitors quickly access information related to academic schedules, campus facilities, events, admissions, placements, and more. The system uses Natural Language Processing (NLP) to understand user queries and provide real-time, context-aware responses.

### 🎨 Design Theme
- **Primary Colors**: Black (#000) and Green (#00ff7f)
- **Modern UI**: Gradient backgrounds, smooth animations, and responsive design
- **Accessibility**: Clean typography and high contrast for readability

---

## 🚨 Problem Statement

Educational institutions often struggle with:
- Managing large volumes of repetitive queries from students and visitors
- Static information dissemination through notice boards and websites
- Time-consuming manual support systems
- Lack of 24/7 availability for student support

**Solution**: An AI-driven chatbot that automates responses to FAQs, offers 24/7 support, and ensures accurate dissemination of campus information.

---

## ✨ Features

### 🤖 Core Chatbot Features
- **Natural Language Understanding (NLU)**: Interprets user intent and entities from text queries
- **Pattern Matching**: Advanced similarity scoring for accurate intent detection
- **Predefined & Dynamic Responses**: Answers common questions and fetches live data
- **Smart Suggestions**: Context-aware follow-up question suggestions
- **Typing Indicators**: Real-time feedback during response generation
- **Chat History**: Persistent logging with timestamps

### 🎓 Campus-Specific Knowledge Base
- **Admissions**: Application process, eligibility criteria, entrance exams
- **Placements**: Statistics, top recruiters, training programs
- **Academics**: Exam schedules, results, credits, timetables
- **Facilities**: Hostel, library, labs, medical center, sports
- **Events**: Technical fests, cultural events, workshops
- **General**: Contact information, timings, WiFi access

### 👤 User Features
- **Student Login**: Secure authentication via Supabase
- **College Email Validation**: Only @iare.ac.in emails accepted
- **Beautiful UI**: Black and green themed modern interface
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Message Timestamps**: Track conversation history

### 👨‍💼 Admin Dashboard
- **Analytics Overview**: Total queries, unique users, top intents
- **FAQ Management**: Add, edit, delete FAQs dynamically
- **Chat Logs**: View all user conversations
- **Visual Charts**: Query trends and intent distribution
- **Real-time Updates**: Instant reflection of changes

### 🔄 Multi-AI Fallback System
- **Primary**: Custom NLP engine with campus-specific knowledge
- **Fallback**: Google Gemini AI for complex queries
- **Seamless**: Automatic switching based on backend availability

---

## 🛠️ Technology Stack

### Frontend
- **Framework**: React 19.1 with Vite
- **Routing**: React Router v7
- **Styling**: Inline CSS with modern gradients and animations
- **Icons**: React Icons (Font Awesome)
- **State Management**: React Hooks (useState, useEffect, useRef)
- **HTTP Client**: Fetch API

### Backend
- **Framework**: Flask 3.0
- **Language**: Python 3.8+
- **NLP**: Custom intent recognition with pattern matching
- **Database**: SQLite3 for lightweight storage
- **CORS**: Flask-CORS for cross-origin requests
- **Environment**: python-dotenv for configuration

### AI Integration
- **Primary**: Custom chatbot engine with rule-based NLP
- **Secondary**: Google Gemini 1.5 Flash API
- **Approach**: Hybrid (rule-based + generative AI)

### Authentication
- **Provider**: Supabase Auth
- **Method**: Email/Password with college domain validation

---

## 📁 Project Structure

```
CampusAssistanceChatBot/
├── backend/
│   ├── app.py                    # Flask server with API endpoints
│   ├── chatbot_engine.py         # NLP engine and intent detection
│   ├── campus_assistant.db       # SQLite database (auto-generated)
│   ├── requirements.txt          # Python dependencies
│   ├── .env.example              # Environment variables template
│   └── README.md                 # Backend documentation
│
├── CampusAssistancechatBot/      # Frontend (React)
│   ├── src/
│   │   ├── page/
│   │   │   ├── userlogin.jsx     # Login page with admin toggle
│   │   │   ├── userPage.jsx      # Student chat interface
│   │   │   └── AdminDashboard.jsx # Admin panel
│   │   ├── supabase/
│   │   │   └── supabase.js       # Supabase configuration
│   │   ├── App.jsx               # Main app with routing
│   │   ├── main.jsx              # Entry point
│   │   └── index.css             # Global styles
│   ├── public/                   # Static assets
│   ├── package.json              # Node dependencies
│   ├── vite.config.js            # Vite configuration
│   └── .env                      # Environment variables
│
└── README.md                     # This file
```

---

## 🚀 Installation & Setup

### Prerequisites
- **Node.js**: v18.0 or higher
- **Python**: 3.8 or higher
- **npm**: v9.0 or higher
- **Git**: Latest version

### Step 1: Clone Repository
```bash
git clone https://github.com/yourusername/CampusAssistanceChatBot.git
cd CampusAssistanceChatBot
```

### Step 2: Backend Setup

#### 2.1 Navigate to backend folder
```bash
cd backend
```

#### 2.2 Create virtual environment
```bash
# Windows
python -m venv venv
venv\Scripts\activate

# Linux/Mac
python3 -m venv venv
source venv/bin/activate
```

#### 2.3 Install dependencies
```bash
pip install -r requirements.txt
```

#### 2.4 Initialize database
```bash
python chatbot_engine.py
```

#### 2.5 Start Flask server
```bash
python app.py
```

The backend will start at `http://localhost:5000`

### Step 3: Frontend Setup

#### 3.1 Open new terminal and navigate to frontend
```bash
cd CampusAssistancechatBot
```

#### 3.2 Install dependencies
```bash
npm install
```

#### 3.3 Configure environment variables
Create/update `.env` file:
```env
VITE_GOOGLE_API_KEY=your_gemini_api_key_here
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_key
```

#### 3.4 Start development server
```bash
npm run dev
```

The frontend will start at `http://localhost:5173`

---

## 📖 Usage

### Student Access

1. **Navigate to Login**: Open `http://localhost:5173`
2. **Select Student Mode**: Click "Student Login" toggle
3. **Enter Credentials**: Use your college email (@iare.ac.in)
4. **Start Chatting**: Ask questions about campus

**Example Questions:**
- "Tell me about the admission process"
- "What are the placement statistics?"
- "Library hours?"
- "How to apply for hostel?"
- "When is the next tech fest?"

### Admin Access

1. **Navigate to Login**: Open `http://localhost:5173`
2. **Select Admin Mode**: Click "Admin Login" toggle
3. **Use Demo Credentials**:
   - Email: `admin@iare.ac.in`
   - Password: `admin123`
4. **Access Dashboard**: Manage FAQs, view analytics, check logs

---

## 🔌 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Endpoints

#### 1. Chat with Bot
```http
POST /api/chat
Content-Type: application/json

{
  "message": "Tell me about admissions",
  "user_id": "user123"
}

Response:
{
  "response": "For admissions, you can visit...",
  "intent": "admission",
  "confidence": 0.85,
  "suggestions": ["Placement info", "Hostel facilities"]
}
```

#### 2. Get All FAQs
```http
GET /api/faqs
GET /api/faqs?category=Admissions

Response:
[
  {
    "id": 1,
    "category": "General",
    "question": "What is the college timing?",
    "answer": "College timings are from 9:00 AM to 4:30 PM",
    "keywords": "timing,hours,schedule"
  }
]
```

#### 3. Add New FAQ (Admin)
```http
POST /api/faqs
Content-Type: application/json

{
  "category": "Admissions",
  "question": "What is the application deadline?",
  "answer": "Applications close on June 30th",
  "keywords": "deadline,last date,application"
}

Response:
{
  "id": 6,
  "message": "FAQ added successfully"
}
```

#### 4. Update FAQ (Admin)
```http
PUT /api/faqs/{id}
Content-Type: application/json

{
  "category": "Admissions",
  "question": "Updated question?",
  "answer": "Updated answer",
  "keywords": "updated,keywords"
}

Response:
{
  "message": "FAQ updated successfully"
}
```

#### 5. Delete FAQ (Admin)
```http
DELETE /api/faqs/{id}

Response:
{
  "message": "FAQ deleted successfully"
}
```

#### 6. Get Analytics (Admin)
```http
GET /api/analytics

Response:
{
  "total_queries": 150,
  "unique_users": 45,
  "top_intents": [
    {"intent": "admission", "count": 30},
    {"intent": "placement", "count": 25}
  ],
  "recent_queries": [...],
  "queries_by_date": [...]
}
```

#### 7. Health Check
```http
GET /api/health

Response:
{
  "status": "healthy",
  "timestamp": "2024-01-15T10:30:00"
}
```

---

## 👨‍💼 Admin Dashboard

### Analytics Tab
- **Overview Cards**: Total queries, unique users, top intent, active days
- **Top Intents Chart**: Visual representation of most asked topics
- **Query Trends**: Last 7 days query distribution
- **Recent Queries**: Latest 10 conversations with intent tags

### FAQ Management Tab
- **Add New FAQ**: Category, question, answer, keywords input form
- **Existing FAQs**: Categorized list with edit/delete actions
- **Inline Editing**: Click edit to modify FAQ in place
- **Dynamic Updates**: Changes reflect immediately in chatbot

### Chat Logs Tab
- **Conversation History**: All user interactions with timestamps
- **Intent Tracking**: View detected intents for each query
- **User Analysis**: Track query patterns and user behavior

---

## 🎨 UI/UX Highlights

### Color Scheme
- **Primary**: `#00ff7f` (Spring Green)
- **Secondary**: `#00cc66` (Dark Green)
- **Background**: `#000000` to `#1a1a1a` (Black gradient)
- **Text**: `#e0e0e0` (Light Gray)
- **Accents**: Neon green glows and shadows

### Design Elements
- **Gradients**: Smooth color transitions on buttons and cards
- **Animations**: Slide-in messages, pulse effects, hover transforms
- **Shadows**: Neon glow effects on interactive elements
- **Typography**: Segoe UI for modern, clean readability
- **Icons**: React Icons for consistent visual language

### Responsive Features
- **Mobile-First**: Works on all screen sizes
- **Touch-Friendly**: Large tap targets for mobile
- **Flexible Layouts**: Grid and flexbox for adaptation
- **Smooth Scrolling**: Custom scrollbars with green theme

---

## 🔮 Future Enhancements

### Phase 1: Voice Integration
- [ ] Voice input/output for accessibility
- [ ] Speech-to-text for queries
- [ ] Text-to-speech for responses
- [ ] Multi-language support

### Phase 2: Advanced AI
- [ ] Sentiment analysis for user satisfaction
- [ ] Context-aware conversations (multi-turn)
- [ ] Personalized responses based on user history
- [ ] Image recognition for campus maps/documents

### Phase 3: Integration
- [ ] Integration with student academic records
- [ ] LMS (Learning Management System) connectivity
- [ ] Google Calendar integration for events
- [ ] WhatsApp and Telegram bot deployment

### Phase 4: Smart Features
- [ ] Automatic ticket generation for unresolved queries
- [ ] AI summarization of campus notices
- [ ] Predictive analytics for common issues
- [ ] Multi-channel deployment (mobile app)
- [ ] Push notifications for important updates

### Phase 5: Enhanced Admin
- [ ] Role-based access control
- [ ] Advanced analytics dashboard
- [ ] Export reports (PDF, CSV)
- [ ] A/B testing for responses
- [ ] Chatbot training interface

---

## 🤝 Contributing

We welcome contributions! Here's how you can help:

### Reporting Bugs
1. Check if the bug already exists in Issues
2. Create a detailed bug report with steps to reproduce
3. Include screenshots if applicable

### Suggesting Features
1. Open an issue with the "enhancement" label
2. Describe the feature and its use case
3. Explain why it would benefit users

### Pull Requests
1. Fork the repository
2. Create a feature branch: `git checkout -b feature/AmazingFeature`
3. Commit changes: `git commit -m 'Add AmazingFeature'`
4. Push to branch: `git push origin feature/AmazingFeature`
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👥 Team

**Project Type**: Academic Project / Proof of Concept

**Institution**: Institute of Aeronautical Engineering (IARE)

**Domain**: Artificial Intelligence & Web Development

---

## 📞 Support

For issues, questions, or suggestions:

- **Email**: support@iare.ac.in
- **GitHub Issues**: [Create an issue](https://github.com/yourusername/CampusAssistanceChatBot/issues)
- **Documentation**: [Wiki](https://github.com/yourusername/CampusAssistanceChatBot/wiki)

---

## 🙏 Acknowledgments

- **Google Gemini**: AI fallback for complex queries
- **Supabase**: Authentication and database services
- **React Icons**: Beautiful icon library
- **Flask**: Lightweight Python web framework
- **Vite**: Fast frontend build tool

---

## 📊 Project Stats

- **Lines of Code**: ~3000+
- **Components**: 3 main pages (Login, User, Admin)
- **API Endpoints**: 7 RESTful endpoints
- **Intent Categories**: 13 predefined intents
- **Database Tables**: 3 (chat_logs, faqs, analytics)

---

<div align="center">

**Made with ❤️ and 🤖 for better campus communication**

⭐ Star this repo if you found it helpful!

</div>

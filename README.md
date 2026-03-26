# Campus Assistance ChatBot

A full-stack campus support chatbot for IARE with:
- React + Vite frontend
- Flask backend
- SQLite storage
- NLP intent detection for campus queries
- Admin dashboard for analytics, users, and FAQs

## Project Overview

This project helps students and admins interact with campus information quickly.

### Student features
- Login with IARE email
- Ask campus-related questions in chat
- Get intent/confidence-based responses
- Forgot-password flow with security question
- View marks through backend API support

### Admin features
- Admin login
- View analytics and recent chat logs
- Manage FAQs (create, update, delete)
- View registered users

## Tech Stack

- **Frontend:** React 19, Vite, React Router, React Icons
- **Backend:** Flask, Flask-CORS, python-dotenv
- **Database:** SQLite (`campus_assistant.db`)
- **NLP/Logic:** Custom rule + similarity matching engine in `backend/chatbot_engine.py`

## Project Structure

```text
CampusAssistanceChatBot/
├── backend/
│   ├── app.py
│   ├── chatbot_engine.py
│   ├── requirements.txt
│   ├── test_intent_detection.py
│   └── test_name_extraction.py
├── CampusAssistancechatBot/
│   ├── package.json
│   ├── vite.config.js
│   └── src/
│       ├── App.jsx
│       └── page/
│           ├── userlogin.jsx
│           ├── ForgotPassword.jsx
│           ├── userPage.jsx
│           └── AdminDashboard.jsx
├── QUICKSTART.bat
└── README.md
```

## Prerequisites

- Node.js 18+
- npm 9+
- Python 3.8+

## Quick Start (Windows)

From the project root:

```bat
QUICKSTART.bat
```

Choose option `3` for first-time setup, then option `6` to run both servers.

## Manual Setup

### 1) Backend

```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python app.py
```

> The backend asks for a startup PIN.
> - You can override it via env variable `SERVER_PIN`

Backend URL: `http://localhost:5000`

### 2) Frontend

In a new terminal:

```bash
cd CampusAssistancechatBot
npm install
npm run dev
```

Frontend URL: `http://localhost:5173`

## Environment Variables


### Frontend (`CampusAssistancechatBot/.env`)

Optional in current implementation:

```env
VITE_GOOGLE_API_KEY=your_key
VITE_GEMINI_API_KEY=your_key
```

## Demo Credentials

These are seeded in the backend database on first run.
## Main API Endpoints

Base URL: `http://localhost:5000/api`

- `POST /chat` - Send chat message
- `GET /faqs` - List FAQs
- `POST /faqs` - Add FAQ
- `PUT /faqs/:id` - Update FAQ
- `DELETE /faqs/:id` - Delete FAQ
- `GET /analytics` - Analytics data
- `GET /health` - Health check
- `POST /auth/login` - Login
- `POST /auth/register` - Register
- `POST /auth/forgot-password` - Get security question
- `POST /auth/verify-answer` - Verify security answer
- `POST /auth/reset-password` - Reset password
- `GET /marks?user_id=...` - Student marks
- `GET /users` - List users

## Testing

From `backend/`:

```bash
python test_intent_detection.py
python test_name_extraction.py
```

## Notes

- `campus_assistant.db` is created automatically by the backend.
- CORS for `/api/*` is enabled in Flask.
- Frontend currently uses `http://localhost:5000` directly in page components.

## License

This project is licensed under the MIT License. See `LICENSE`.

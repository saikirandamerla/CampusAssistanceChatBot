# 🚀 Complete Setup Guide - Campus Assistant Chatbot

This guide will walk you through setting up the Campus Assistant Chatbot from scratch.

---

## 📋 Prerequisites Checklist

Before starting, make sure you have:

- [ ] **Node.js** (v18.0 or higher) - [Download](https://nodejs.org/)
- [ ] **Python** (3.8 or higher) - [Download](https://www.python.org/)
- [ ] **Git** - [Download](https://git-scm.com/)
- [ ] **Code Editor** (VS Code recommended) - [Download](https://code.visualstudio.com/)
- [ ] **Google Gemini API Key** - [Get Free Key](https://makersuite.google.com/app/apikey)
- [ ] **Supabase Account** (Optional for production) - [Sign Up](https://supabase.com/)

---

## 🔧 Installation Steps

### Step 1: Verify Prerequisites

Open terminal/command prompt and verify installations:

```bash
# Check Node.js
node --version
# Should show v18.0.0 or higher

# Check Python
python --version
# Should show Python 3.8.0 or higher

# Check npm
npm --version
# Should show 9.0.0 or higher

# Check Git
git --version
```

### Step 2: Get the Project

#### Option A: Clone from GitHub
```bash
git clone https://github.com/yourusername/CampusAssistanceChatBot.git
cd CampusAssistanceChatBot
```

#### Option B: Download ZIP
1. Download project ZIP file
2. Extract to desired location
3. Open terminal in extracted folder

### Step 3: Backend Setup (Python/Flask)

#### 3.1 Navigate to backend folder
```bash
cd backend
```

#### 3.2 Create Python Virtual Environment

**Windows:**
```bash
python -m venv venv
venv\Scripts\activate
```

**Mac/Linux:**
```bash
python3 -m venv venv
source venv/bin/activate
```

You should see `(venv)` in your terminal prompt.

#### 3.3 Install Python Dependencies
```bash
pip install -r requirements.txt
```

Expected output:
```
Successfully installed Flask-3.0.0 Flask-CORS-4.0.0 python-dotenv-1.0.0
```

#### 3.4 Initialize Database with Default FAQs
```bash
python chatbot_engine.py
```

Expected output:
```
🤖 Testing Chatbot Engine
==================================================
✅ Default FAQs initialized

👤 User: Hello
🤖 Bot: Hello! I'm your Campus Assistant. How can I help you today?
   Intent: greeting (Confidence: 0.85)
...
```

#### 3.5 Start Backend Server
```bash
python app.py
```

Expected output:
```
🚀 Campus Assistant Chatbot Backend Starting...
📊 Database initialized
🤖 Chatbot engine ready
 * Running on http://127.0.0.1:5000
 * Restarting with stat
 * Debugger is active!
```

✅ **Backend is now running!** Keep this terminal open.

### Step 4: Frontend Setup (React/Vite)

#### 4.1 Open NEW Terminal Window
Keep the backend terminal running and open a new terminal.

#### 4.2 Navigate to Frontend Folder
```bash
cd CampusAssistanceChatBot/CampusAssistancechatBot
```

#### 4.3 Install Node Dependencies
```bash
npm install
```

This may take 2-3 minutes. Expected output:
```
added 250 packages, and audited 251 packages in 2m
found 0 vulnerabilities
```

#### 4.4 Configure Environment Variables

Create a `.env` file in the `CampusAssistancechatBot` folder:

```bash
# Windows (PowerShell)
echo VITE_GOOGLE_API_KEY=your_api_key_here > .env

# Mac/Linux
echo "VITE_GOOGLE_API_KEY=your_api_key_here" > .env
```

Or manually create `.env` file with:
```env
VITE_GOOGLE_API_KEY=AIzaSyCR6Sc5CzyKJ4bBjNakJDHBed4j3GBNGzE
```

**📝 Note**: Get your free Gemini API key from [Google AI Studio](https://makersuite.google.com/app/apikey)

#### 4.5 Start Frontend Development Server
```bash
npm run dev
```

Expected output:
```
  VITE v7.0.4  ready in 500 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help
```

✅ **Frontend is now running!**

---

## 🎉 Access the Application

### Student Chat Interface
1. Open browser: `http://localhost:5173`
2. Click **"Student Login"** tab
3. For testing without Supabase, modify code to bypass auth
4. Or set up Supabase (see below)

### Admin Dashboard
1. Go to: `http://localhost:5173`
2. Click **"Admin Login"** tab
3. Enter credentials:
   - **Email**: `admin@iare.ac.in`
   - **Password**: `admin123`
4. Click "Admin Login"

---

## 🔐 Optional: Supabase Setup

If you want full authentication:

### 1. Create Supabase Project
1. Go to [supabase.com](https://supabase.com)
2. Sign up / Log in
3. Create new project
4. Wait for project initialization (~2 minutes)

### 2. Get Credentials
1. Go to Project Settings > API
2. Copy:
   - **Project URL**
   - **Anon Public Key**

### 3. Update Frontend .env
```env
VITE_GOOGLE_API_KEY=your_gemini_key
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 4. Create Users Table
1. Go to Table Editor in Supabase
2. Create new table: `users`
3. Add columns:
   - `id` (uuid, primary key)
   - `email` (text)
   - `created_at` (timestamp)

### 5. Enable Email Auth
1. Go to Authentication > Providers
2. Enable Email provider
3. Disable email confirmation (for testing)

---

## 🧪 Testing the Application

### Test Backend API
```bash
# Open new terminal
curl http://localhost:5000/api/health
```

Expected response:
```json
{"status":"healthy","timestamp":"2024-01-15T10:30:00"}
```

### Test Chat Endpoint
```bash
curl -X POST http://localhost:5000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message":"Hello","user_id":"test"}'
```

### Test Frontend
1. Go to `http://localhost:5173`
2. Try both Student and Admin login
3. Ask chatbot questions:
   - "Tell me about admissions"
   - "Library hours"
   - "Placement statistics"

---

## 🐛 Troubleshooting

### Backend Issues

**Problem**: `ModuleNotFoundError: No module named 'flask'`
**Solution**: 
```bash
# Make sure virtual environment is activated
# Windows: venv\Scripts\activate
# Mac/Linux: source venv/bin/activate
pip install -r requirements.txt
```

**Problem**: `Address already in use: Port 5000`
**Solution**:
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:5000 | xargs kill -9
```

**Problem**: SQLite database locked
**Solution**:
```bash
# Delete existing database and reinitialize
rm campus_assistant.db
python chatbot_engine.py
```

### Frontend Issues

**Problem**: `npm install` fails
**Solution**:
```bash
# Clear npm cache
npm cache clean --force
# Delete node_modules and package-lock
rm -rf node_modules package-lock.json
# Reinstall
npm install
```

**Problem**: Vite shows blank page
**Solution**:
```bash
# Check console for errors (F12)
# Verify .env file exists
# Restart dev server
npm run dev
```

**Problem**: CORS error when calling backend
**Solution**:
- Make sure backend is running on port 5000
- Check Flask-CORS is installed: `pip install flask-cors`
- Verify BACKEND_URL in userPage.jsx is `http://localhost:5000`

### Common Issues

**Problem**: "Backend unavailable" message in chat
**Solution**:
- Check backend is running: `http://localhost:5000/api/health`
- Verify no firewall blocking port 5000
- Check Flask console for errors

**Problem**: Admin login not working
**Solution**:
- Use exact credentials: `admin@iare.ac.in` / `admin123`
- Make sure Admin mode toggle is selected
- Check browser console for errors (F12)

---

## 📦 Building for Production

### Build Frontend
```bash
cd CampusAssistancechatBot
npm run build
```

Output will be in `dist/` folder.

### Deploy Backend
```bash
# Use Gunicorn for production
pip install gunicorn
gunicorn -w 4 -b 0.0.0.0:5000 app:app
```

### Environment Variables for Production
```env
FLASK_ENV=production
FLASK_DEBUG=False
SECRET_KEY=generate-a-secure-random-key
```

---

## 🔄 Updating the Project

### Pull Latest Changes
```bash
git pull origin main
```

### Update Backend Dependencies
```bash
cd backend
pip install -r requirements.txt --upgrade
```

### Update Frontend Dependencies
```bash
cd CampusAssistancechatBot
npm install
```

---

## 📚 Next Steps

After successful setup:

1. ✅ **Customize FAQs**: Use admin dashboard to add college-specific FAQs
2. ✅ **Test All Intents**: Try different questions to verify responses
3. ✅ **Add More Intents**: Edit `chatbot_engine.py` to add new intents
4. ✅ **Customize UI**: Modify colors, logos, and text in components
5. ✅ **Deploy**: Consider Vercel (frontend) + Heroku (backend)

---

## 🎓 Learning Resources

- **Flask Tutorial**: https://flask.palletsprojects.com/
- **React Tutorial**: https://react.dev/learn
- **NLP Basics**: https://www.nltk.org/
- **API Design**: https://restfulapi.net/

---

## 💡 Tips

1. **Keep terminals open**: Don't close backend/frontend terminals
2. **Use separate browsers**: Test student and admin in different browsers
3. **Check logs**: Always monitor Flask console for errors
4. **Save often**: Backend auto-reloads, but save files for changes to take effect
5. **Test incrementally**: Test after each major change

---

## 🆘 Getting Help

If you're still stuck:

1. Check the main README.md for detailed documentation
2. Review error messages in terminal/console
3. Search for error messages online
4. Create an issue on GitHub with:
   - Error message
   - Steps to reproduce
   - Your environment (OS, Python version, Node version)

---

<div align="center">

**🎉 Congratulations! Your Campus Assistant Chatbot is ready!**

Happy coding! 🚀

</div>

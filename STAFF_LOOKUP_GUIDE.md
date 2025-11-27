# 👥 Staff Lookup Feature - User Guide

## Overview
The Campus Assistant Chatbot now includes a **Staff Lookup** feature that allows users to:
1. **View all college staff** - Get a complete list of faculty and staff members
2. **Search for specific faculty** - Get detailed profile information for individual staff members

---

## How to Use

### 1️⃣ **View All Staff Members**

Ask the chatbot general questions about faculty/staff:

**Example queries:**
- `"Show me all staff"`
- `"List all faculty"`
- `"Show college staff"`
- `"Who are the faculty members?"`
- `"Show me the teachers"`

**What you'll get:**
- A formatted list of up to 15 faculty members
- Name, designation, email, and phone (when available)
- Link to the full faculty directory
- Tips on how to search for specific faculty

---

### 2️⃣ **Search for Specific Faculty**

Ask about a particular staff member by name:

**Example queries:**
- `"Tell me about Prof. [Name]"`
- `"Who is Dr. [Name]?"`
- `"Show me details of Professor [Name]"`
- `"Info about [Name]"`

**What you'll get:**
- Faculty member's full name
- Designation (Professor, Associate Professor, etc.)
- Email address
- Phone number (if available)
- Link to their profile page

---

## How It Works

### Backend Architecture

1. **Web Scraping**
   - Fetches data from `iare.ac.in` in real-time
   - Scans faculty/staff pages for profile information
   - Extracts structured data (name, designation, email, phone)

2. **Smart Detection**
   - Detects when users ask about faculty in general vs. specific people
   - Uses NLP pattern matching to extract names from queries
   - Removes common titles (Prof, Dr, etc.) to isolate actual names

3. **Response Formatting**
   - Presents data in a clean, readable format
   - Uses Markdown for better formatting in the chat UI
   - Provides helpful suggestions for follow-up queries

---

## Technical Details

### Files Modified

**Backend:**
- `backend/chatbot_engine.py`
  - Added `fetch_all_staff()` - scrapes and returns list of all staff
  - Added `fetch_staff_profile(name)` - finds specific faculty member
  - Added `extract_name_from_message()` - extracts person names from queries
  - Enhanced `get_response()` - handles both general and specific staff queries

- `backend/requirements.txt`
  - Added `requests>=2.28.0` - HTTP requests
  - Added `beautifulsoup4>=4.12.0` - HTML parsing

**Frontend:**
- `CampusAssistanceChatBot/src/page/userPage.jsx`
  - Removed Gemini API fallback (fixes 429 rate limit errors)
  - Now exclusively uses local Flask backend

---

## Setup Instructions

### 1. Install Dependencies
```powershell
cd C:\chatbot\CampusAssistanceChatBot\backend
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

### 2. Start Backend Server
```powershell
cd C:\chatbot\CampusAssistanceChatBot\backend
.\venv\Scripts\Activate.ps1
python app.py
```

Backend will run on: `http://localhost:5000`

### 3. Start Frontend
```powershell
cd C:\chatbot\CampusAssistanceChatBot\CampusAssistanceChatBot
npm run dev
```

Frontend will run on: `http://localhost:5173` (or similar Vite port)

---

## API Endpoints

### POST `/api/chat`
Main chatbot endpoint that handles all queries including staff lookup.

**Request:**
```json
{
  "message": "show me all staff",
  "user_id": "user_123"
}
```

**Response (Staff List):**
```json
{
  "response": "### 👥 **IARE Faculty & Staff**\n\n1. **Dr. John Doe**\n   • Professor\n   • 📧 john.doe@iare.ac.in\n...",
  "intent": "faculty_list",
  "confidence": 0.95,
  "suggestions": ["Department contacts", "HOD info", "Consultation hours"]
}
```

**Response (Specific Faculty):**
```json
{
  "response": "### 👤 Dr. John Doe\n\n**Designation:** Professor\n**Email:** john.doe@iare.ac.in\n**Phone:** +91-1234567890\n**Profile:** https://www.iare.ac.in/faculty/...",
  "intent": "faculty_profile",
  "confidence": 0.95,
  "suggestions": ["Show all staff", "Department contacts", "More faculty info"]
}
```

---

## Limitations & Notes

1. **Network Dependency**
   - Requires internet access to scrape `iare.ac.in`
   - Response time depends on website availability

2. **Data Accuracy**
   - Uses heuristic scraping (not an official API)
   - Information is as current as the website
   - Some faculty may not be detected if page structure differs

3. **Performance**
   - First request may take 5-10 seconds (scraping multiple pages)
   - Consider adding caching for production use

4. **Rate Limiting**
   - Respectful scraping (limits to 10 pages per request)
   - Timeout set to 8-10 seconds per page

---

## Future Enhancements

### Recommended Improvements:

1. **Caching**
   - Cache staff list in database
   - Refresh daily or on-demand
   - Faster response times

2. **Department Filtering**
   - Allow users to filter by department (CSE, ECE, etc.)
   - Example: `"Show me CSE faculty"`

3. **Advanced Search**
   - Search by designation, department, or expertise
   - Example: `"Show me all Professors in CSE"`

4. **Profile Photos**
   - Extract and display faculty photos if available

5. **Office Hours**
   - Include consultation hours and office locations

---

## Troubleshooting

### Issue: "Unable to connect to chatbot backend"
**Solution:** Make sure Flask server is running on port 5000
```powershell
cd C:\chatbot\CampusAssistanceChatBot\backend
python app.py
```

### Issue: No staff found / Empty list
**Possible causes:**
- Website structure changed (scraping patterns need update)
- Network connectivity issues
- Website temporarily unavailable

**Solution:** Check if `https://www.iare.ac.in` is accessible in your browser

### Issue: Specific faculty not found
**Possible causes:**
- Name spelling doesn't match website
- Faculty profile not linked from homepage
- Name formatting differs

**Solution:** Try variations of the name or use general staff listing

---

## Support

For issues or questions:
1. Check Flask server logs in terminal
2. Verify network connectivity to `iare.ac.in`
3. Test with simple queries first (`"show staff"`)
4. Check browser console for frontend errors

---

**Last Updated:** November 25, 2025  
**Version:** 2.0 with Staff Lookup Feature

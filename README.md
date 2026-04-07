# 🧠 WellnessHub — Digital Mental Health Support System

A full-stack **MERN** application with **AI-powered mood analysis**, **personalized dashboard**, and a **chatbot** (MindMate) for university students.

---

## 🏗️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + Vite + React Router |
| Backend | Node.js + Express.js |
| Database | MongoDB + Mongoose |
| AI | Google Gemini 1.5 Flash API |
| Auth | JWT (JSON Web Tokens) |
| Charts | Recharts |

---

## 🚀 Getting Started

### 1. Setup MongoDB
- **Option A (Cloud):** Create a free cluster at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) and get a connection string.
- **Option B (Local):** Install MongoDB locally — default URI: `mongodb://localhost:27017/wellness_db`

### 2. Configure Backend Environment
Edit `backend/.env`:
```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key_here
GEMINI_API_KEY=your_gemini_api_key_here   # Get from https://aistudio.google.com/
PORT=5000
```

> **Note:** The app works WITHOUT a Gemini API key using a smart rule-based fallback. Add the key for full AI power.

### 3. Run the Backend
```bash
cd backend
npm run dev
```
Server starts on: http://localhost:5000

### 4. Run the Frontend
```bash
cd frontend
npm run dev
```
App opens on: http://localhost:5173

---

## 🤖 AI Features

### Mood Analysis on Login
- After logging in, the user writes a short journal entry or selects a mood
- The **Gemini AI** reads the text, detects the emotional state, risk level, and generates 3 personalized suggestions
- Falls back gracefully to rule-based analysis if no API key is set

### Personalized Dashboard
- Dashboard greeting, tips and video recommendations change based on:
  - Current mood score
  - Assessment data (stress, exams, challenges)
  - Risk level calculation
  - Mood history average

### MindMate Chatbot
- Floating chat widget available on every page
- Maintains full conversation history in session
- Gemini AI responds with empathetic, context-aware support
- Falls back to curated responses if API is unavailable

---

## 📁 Project Structure

```
/
├── backend/
│   ├── controllers/      # authController, aiController, moodController
│   ├── middleware/        # JWT auth middleware
│   ├── models/            # User, MoodEntry, ChatLog (Mongoose)
│   ├── routes/            # auth, mood, ai, dashboard
│   ├── server.js
│   └── .env
├── frontend/
│   └── src/
│       ├── pages/         # Login, Register, Assessment, Dashboard, MoodCheck, Progress, Community, Academics
│       ├── components/    # Layout, Chatbot
│       ├── context/       # AuthContext (JWT + user state)
│       └── services/      # Axios API service
└── legacy/               # Original HTML/JS files (reference)
```

---

## 🔑 API Endpoints

| Method | Route | Description |
|--------|-------|-------------|
| POST | `/api/auth/register` | Register user |
| POST | `/api/auth/login` | Login + get JWT |
| GET | `/api/auth/me` | Get current user |
| PUT | `/api/auth/assessment` | Save assessment |
| POST | `/api/mood` | Save mood entry |
| GET | `/api/mood/history` | Get mood history |
| GET | `/api/mood/stats` | Get mood statistics |
| POST | `/api/ai/analyze-mood` | AI mood analysis |
| POST | `/api/ai/chat` | MindMate chatbot |
| GET | `/api/dashboard` | Personalized dashboard plan |

---

## 🌐 Getting a Gemini API Key (Free)
1. Go to [https://aistudio.google.com/](https://aistudio.google.com/)
2. Sign in with your Google account
3. Click **"Get API Key"**
4. Copy the key and paste it in `backend/.env` as `GEMINI_API_KEY`
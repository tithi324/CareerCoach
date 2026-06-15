# CareerCoach AI

An AI-powered career guidance platform that helps software developers master their learning journeys through personalized roadmaps, curated resources, and professional mock interviews.

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Backend Setup](#backend-setup)
  - [Frontend Setup](#frontend-setup)
- [API Reference](#api-reference)
- [Environment Variables](#environment-variables)
- [Pages & Routes](#pages--routes)
- [Architecture](#architecture)
- [Roadmap (Upcoming Features)](#roadmap-upcoming-features)

---

## Overview

CareerCoach AI takes a user's career goal (e.g. "Become a Senior Fullstack Developer"), their current skill level, and their weekly time commitment — then uses the **Groq LPU** (Llama 3.3 70B) to instantly generate a structured, milestone-driven learning curriculum with curated resources for each step.

---

## Features

| Feature | Status |
|---|---|
| AI-generated personalized roadmaps | ✅ Live |
| Curated resources per milestone (YouTube, docs, articles) | ✅ Live |
| Progress tracking with milestone completion | ✅ Live (client-side) |
| User authentication (login / signup) | ✅ Live (client-side, localStorage) |
| Protected routes | ✅ Live |
| AI mock interviews | 🔜 Coming soon |
| Daily / weekly AI progress reviews | 🔜 Coming soon |
| Backend auth endpoints | 🔜 Coming soon |

---

## Tech Stack

### Frontend
- **React 19** with **TypeScript** via Vite
- **Tailwind CSS v4** for styling
- **Framer Motion** for animations
- **Lucide React** for icons
- **React Router DOM v7** for routing
- **Inter** font (Google Fonts)

### Backend
- **FastAPI** (Python) — async REST API
- **Uvicorn** — ASGI server
- **SQLAlchemy** — ORM
- **SQLite** — portable file-based database (`careercoach.db`)
- **Pydantic** — request/response validation
- **Groq SDK** — LPU inference (sub-second AI responses)
- **python-dotenv** — environment variable management

### AI
- **Provider:** Groq Cloud
- **Model:** `llama-3.3-70b-versatile`
- **Use cases:** Roadmap generation, resource curation

---

## Project Structure

```
CareerCoach/
├── backend/
│   ├── main.py                  # FastAPI app entry point, CORS config
│   ├── database.py              # SQLAlchemy engine & session
│   ├── models.py                # ORM models (User, Roadmap, Milestone, Interview, ProgressReview)
│   ├── schemas.py               # Pydantic request/response schemas
│   ├── requirements.txt
│   ├── .env                     # GROQ_API_KEY
│   ├── careercoach.db           # SQLite database (auto-created)
│   ├── routers/
│   │   └── roadmaps.py          # /roadmaps endpoints
│   └── services/
│       └── groq_client.py       # Groq API integration & resource normalization
│
├── frontend/
│   ├── index.html               # HTML entry (Inter font loaded here)
│   ├── vite.config.ts
│   ├── src/
│   │   ├── main.tsx             # React root
│   │   ├── App.tsx              # Router + AuthProvider
│   │   ├── index.css            # Tailwind base + Inter font variable
│   │   ├── context/
│   │   │   └── AuthContext.tsx  # Client-side auth (localStorage)
│   │   ├── lib/
│   │   │   └── api.ts           # Typed fetch wrappers for all backend endpoints
│   │   ├── components/
│   │   │   ├── AppHeader.tsx    # Sticky header for authenticated pages
│   │   │   ├── AuthShell.tsx    # Shared glass-card layout for login/signup
│   │   │   ├── ProtectedRoute.tsx
│   │   │   └── ShinyText.tsx    # Animated gradient text
│   │   └── pages/
│   │       ├── LandingPage.tsx       # Hero page (video bg, stats, animated heading)
│   │       ├── LoginPage.tsx
│   │       ├── SignupPage.tsx
│   │       ├── RoadmapsPage.tsx      # Library of all roadmaps
│   │       ├── GenerateRoadmapPage.tsx  # Form → Groq → new roadmap
│   │       └── RoadmapDetailPage.tsx    # Milestone timeline + resources
│
├── spec.md                      # Product specification
├── tech.md                      # Technical specification
└── README.md
```

---

## Getting Started

### Prerequisites

- **Python 3.10+**
- **Node.js 18+** and **npm**
- A **Groq API key** — free at [console.groq.com](https://console.groq.com)

---

### Backend Setup

```bash
# 1. Enter the backend directory
cd CareerCoach/backend

# 2. Create and activate a virtual environment
python -m venv venv

# Windows
.\venv\Scripts\Activate.ps1

# macOS / Linux
source venv/bin/activate

# 3. Install dependencies
pip install -r requirements.txt

# 4. Add your Groq API key to .env
# (already present in the file — replace with your own key if needed)
# GROQ_API_KEY=your_key_here

# 5. Start the API server
uvicorn main:app --reload --port 8000
```

The API is now live at **http://127.0.0.1:8000**
Interactive docs: **http://127.0.0.1:8000/docs**

> **PowerShell execution policy error?**
> Run `Set-ExecutionPolicy -Scope Process -ExecutionPolicy RemoteSigned` then re-run the activate command.

---

### Frontend Setup

In a **separate terminal**:

```bash
# 1. Enter the frontend directory
cd CareerCoach/frontend

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

The app is now live at **http://localhost:5173**

> The frontend calls `http://127.0.0.1:8000` by default. To override, set `VITE_API_URL` in a `.env` file inside the `frontend/` folder.

---

## API Reference

Base URL: `http://127.0.0.1:8000`

### `GET /`
Health check.

**Response:** `{ "message": "Welcome to the CareerCoach API" }`

---

### `POST /roadmaps/`
Generate a new AI-powered roadmap via Groq and persist it.

**Request body:**
```json
{
  "goal": "Become a Senior Fullstack Developer",
  "current_level": "Intermediate",
  "time_commitment": "20 hours/week"
}
```

**Response:**
```json
{
  "roadmap_id": 1,
  "title": "Become a Senior Fullstack Developer",
  "milestones": [
    {
      "title": "Master JavaScript Fundamentals",
      "description": "...",
      "resources": [
        { "title": "JavaScript.info", "type": "docs", "url": "https://javascript.info" },
        { "title": "JavaScript Crash Course", "type": "video", "url": "https://youtube.com/results?..." }
      ]
    }
  ]
}
```

---

### `GET /roadmaps/`
Retrieve all saved roadmaps.

**Response:** Array of `{ id, title, status, created_at }`

---

### `GET /roadmaps/{roadmap_id}`
Retrieve a specific roadmap with its ordered milestones.

**Response:** `{ id, title, status, created_at, milestones[] }`

---

## Environment Variables

### Backend (`backend/.env`)

| Variable | Description |
|---|---|
| `GROQ_API_KEY` | Your Groq Cloud API key |

### Frontend (optional `frontend/.env`)

| Variable | Default | Description |
|---|---|---|
| `VITE_API_URL` | `http://127.0.0.1:8000` | Backend base URL |

---

## Pages & Routes

| Path | Page | Auth required |
|---|---|---|
| `/` | Landing (hero) | No |
| `/login` | Login | No |
| `/signup` | Sign up | No |
| `/roadmaps` | Roadmap library | Yes |
| `/roadmaps/new` | Generate a roadmap | Yes |
| `/roadmaps/:id` | Roadmap detail + milestones | Yes |

Unauthenticated users hitting a protected route are redirected to `/login` and returned to their destination after signing in.

---

## Architecture

```
Browser (React SPA)
       │
       │  REST (JSON)
       ▼
FastAPI Server :8000
       │
       ├── SQLite (careercoach.db)
       │     └── users / roadmaps / milestones / interviews / progress_reviews
       │
       └── Groq Cloud API (Llama 3.3 70B)
             └── Roadmap + resource generation
```

**Auth flow (current):** Client-side only — user credentials are stored in `localStorage` behind a typed React context. This is intentional scaffolding; swapping in real backend auth requires only replacing the `login`/`signup` function bodies in `AuthContext.tsx`.

**Resource normalization:** Every resource returned by the AI is normalised server-side before saving. Missing or invalid URLs are replaced with guaranteed-valid YouTube/Google search links so every milestone always has clickable resources.

---

## Roadmap (Upcoming Features)

- **Backend auth** — FastAPI `/auth` endpoints with JWT tokens (the `User` model is already defined)
- **Milestone completion sync** — `PATCH /milestones/{id}/complete` to persist progress to the database
- **AI mock interviews** — contextual, milestone-aware chat interview simulator with scoring and feedback
- **Daily / weekly AI reviews** — automated progress summaries via the `ProgressReview` model
- **Resource filtering** — filter by type (video / article / docs) or difficulty within each milestone
- **Roadmap visualization** — interactive timeline / graph view of the learning journey

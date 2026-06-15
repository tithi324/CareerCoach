# CareerCoach - Technical Specifications

This document outlines the technical architecture, stack, and integration patterns for the CareerCoach application.

## 1. Tech Stack

### Frontend
- **Framework:** React (via Vite for fast development builds).
- **Styling:** Vanilla CSS (Modern CSS features like variables, Flexbox/Grid, and animations).
- **Icons:** Lucide-React.
- **State Management:** React Context API or standard hooks (useState/useEffect).
- **Communication:** Axios or Fetch API for backend interaction.

### Backend
- **Framework:** FastAPI (Python).
- **Asynchronous support:** High-performance async endpoints.
- **Data Validation:** Pydantic models.
- **Security:** CORS middleware for frontend-backend communication.

### LLM Integration
- **Provider:** Groq (LPU Inference Engine for sub-second latency).
- **Models:** Llama 3 (70B or 8B) or Mixtral via Groq API.
- **Logic:** Prompt engineering for roadmap generation, interview simulations, and weekly reviews.

### Database
- **Engine:** SQLite (Portable, file-based database).
- **ORM:** SQLAlchemy (for database modeling and migrations).
- **Schema Management:** Alembic (optional, for migrations).

## 2. System Architecture

### Components
1. **Frontend Client:** React SPA handles user interactions, roadmap visualization, and the interview chat interface.
2. **REST API Server:** FastAPI handles business logic, database transactions, and interacts with the Groq API.
3. **Database Layer:** SQLite stores user profiles, roadmap data, resource links, and interview logs.

### AI Integration Flow
1. **Request:** Frontend sends user goal (e.g., "Fullstack Dev") to Backend.
2. **Processing:** Backend constructs a specialized prompt for Groq.
3. **Inference:** Groq returns structured JSON (e.g., Roadmap steps).
4. **Storage & Response:** Backend saves the roadmap to SQLite and returns it to the Frontend.

## 3. Data Schema (High Level)
- **Users:** (if auth implemented) ID, name, goal, current_level.
- **Roadmaps:** ID, user_id, title, status (active/completed), created_at.
- **Milestones:** ID, roadmap_id, title, description, resources (json), order, completed (bool).
- **Interviews:** ID, user_id, milestone_id, transcript (json), score, feedback.
- **ProgressReviews:** ID, user_id, content, type (daily/weekly), created_at.

## 4. Development Goals
- **Responsiveness:** Mobile-first design for learning on the go.
- **Speed:** Sub-500ms responses for AI interactions using Groq.
- **UI/UX:** Premium dark-themed design with "Glassmorphism" effects.

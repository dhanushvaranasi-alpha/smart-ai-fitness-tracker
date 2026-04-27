# ForgeAi — Smart AI Fitness Tracker

A full-stack AI-powered fitness tracking web app built with React + Vite (frontend) and FastAPI (backend). ForgeAi lets you log workouts, track progress, compete on leaderboards, and chat with an AI fitness coach powered by your own API key.

---

## Features

- **AI Fitness Coach** — Real-time chat with an LLM of your choice (OpenAI GPT-4o, Anthropic Claude, or Google Gemini). Your API key is stored locally and never sent to a third-party server.
- **Workout Journey** — Browse workout plans → start a live session → view a post-workout summary.
- **Progress Tracking** — Weekly activity charts, badge milestones, and personal records.
- **Leaderboard** — Community rankings and streak tracking.
- **Quests** — Gamified challenges to keep you motivated.
- **Customizable AI System Prompt** — Edit the AI coach's persona and instructions from Settings.
- **Safety Guardrail** — A server-side guardrail is always appended to every AI prompt. It restricts the coach to fitness topics, forbids medical diagnoses, and requires a disclaimer on every response. It cannot be bypassed from the frontend.
- **Multi-provider LLM support** — Switch between GPT-4o, Claude 3.5 Sonnet, and Gemini (including custom model IDs like `gemini-2.0-flash-lite`) from Settings.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19, React Router v7, Vite 8, Tailwind CSS v4 |
| Backend | FastAPI, Uvicorn, Pydantic v2 |
| AI Providers | OpenAI SDK, Anthropic SDK, Google GenAI SDK |
| Styling | Material Symbols icons, Lexend font |
| Storage | `localStorage` (API keys, model preference, system prompt) |

---

## Project Structure

```
smart-ai-fitness-tracker/
├── backend/
│   ├── main.py            # FastAPI app — /api/chat, /api/metrics, /api/workout/active
│   └── requirements.txt
└── frontend/
    ├── src/
    │   ├── App.jsx             # Router, MobileSidebar, BottomNavBar
    │   ├── hooks/
    │   │   └── useHtmlNavigation.js  # Intercepts <a href> clicks for React Router
    │   └── pages/
    │       ├── Onboarding.jsx   # API key + model selection setup
    │       ├── Dashboard.jsx    # Home with metrics and quick actions
    │       ├── WorkoutDetail.jsx
    │       ├── ActiveWorkout.jsx
    │       ├── Summary.jsx
    │       ├── AICoach.jsx      # AI Coach landing page
    │       ├── ForgeAIChat.jsx  # Live AI chat interface
    │       ├── Progress.jsx
    │       ├── Leaderboard.jsx
    │       ├── Quests.jsx
    │       └── Settings.jsx     # API key, model, system prompt settings
    ├── package.json
    └── vite.config.js
```

---

## Getting Started

### Prerequisites

- Node.js 18+
- Python 3.10+
- An API key from at least one provider:
  - [OpenAI](https://platform.openai.com/api-keys) — for GPT-4o
  - [Anthropic](https://console.anthropic.com/) — for Claude
  - [Google AI Studio](https://aistudio.google.com/app/apikey) — for Gemini

### 1. Clone the repository

```bash
git clone https://github.com/your-username/smart-ai-fitness-tracker.git
cd smart-ai-fitness-tracker
```

### 2. Start the backend

```bash
cd backend
pip install -r requirements.txt
python main.py
```

The API will be available at `http://localhost:8000`.

### 3. Start the frontend

```bash
cd frontend
npm install
npm run dev
```

The app will be available at `http://localhost:3000`.

### 4. Configure your API key

1. Open the app at `http://localhost:3000`
2. Complete onboarding — select your preferred AI model and enter your API key
3. Or go to **Settings** at any time to update your key, model, or system prompt

---

## User Flows

### Workout Journey
`Dashboard` → `Workout Detail` → `Active Workout` → `Summary` → `Dashboard`

### AI Activation
`Onboarding` (enter API key) → `Dashboard` → `AI Coach` → `ForgeAi Chat`

### Settings
`Settings` → select model → enter API key → optionally customize system prompt → Save

---

## API Endpoints

| Method | Path | Description |
|---|---|---|
| `GET` | `/api/metrics` | Returns mock heart rate, steps, calories |
| `GET` | `/api/workout/active` | Returns mock active workout data |
| `POST` | `/api/chat` | Proxies chat to the selected LLM provider |

### POST `/api/chat` request body

```json
{
  "message": "What should I eat after a long run?",
  "api_key": "sk-...",
  "model": "claude-3-5-sonnet-20241022",
  "history": [
    { "role": "user", "content": "..." },
    { "role": "assistant", "content": "..." }
  ],
  "system": "Optional custom system prompt"
}
```

---

## Safety & Privacy

- API keys are stored only in your browser's `localStorage`. They are sent directly from your browser to the backend and then to the LLM provider — they are never persisted server-side.
- The backend appends a locked safety guardrail to every system prompt that:
  - Restricts responses to fitness, nutrition, and wellness topics
  - Prohibits medical diagnoses or prescription of medications
  - Prohibits dangerous training or extreme dietary advice
  - Requires a disclaimer on every response

---

## License

MIT

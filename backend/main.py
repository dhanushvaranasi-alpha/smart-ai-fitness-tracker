from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional

app = FastAPI(title="Smart AI Fitness Coach API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

SYSTEM_PROMPT = (
    "You are ForgeAi, an elite AI fitness coach integrated into the ForgeAi training platform. "
    "You provide personalized, data-driven workout and nutrition advice. "
    "Be concise, actionable, and motivating. "
    "Always end your response with this disclaimer on a new line: "
    "'⚠️ This advice is data-driven and not a substitute for professional medical or fitness counsel.'"
)


class UserProfile(BaseModel):
    name: str
    age: int
    weight: float


class ChatMessage(BaseModel):
    role: str
    content: str


class ChatRequest(BaseModel):
    message: str
    api_key: str
    model: str
    history: List[ChatMessage] = []
    system: Optional[str] = None


@app.get("/api/metrics")
async def get_metrics():
    return {
        "heart_rate": 142,
        "steps": 8432,
        "active_calories": 520,
        "recent_activities": [
            {"type": "HIIT", "duration": "30 min", "calories": 300},
            {"type": "Yoga", "duration": "45 min", "calories": 150}
        ]
    }


@app.get("/api/workout/active")
async def get_active_workout():
    return {
        "type": "Outdoor Run",
        "duration": "24:15",
        "distance": "3.2 km",
        "pace": "5:30 /km",
        "current_hr": 155,
        "target_hr": "150-165"
    }


@app.post("/api/chat")
async def chat(request: ChatRequest):
    system = request.system or SYSTEM_PROMPT

    # Build message history (exclude any empty messages)
    history = [{"role": m.role, "content": m.content} for m in request.history if m.content.strip()]

    try:
        if request.model.startswith("gpt"):
            from openai import OpenAI
            client = OpenAI(api_key=request.api_key)
            messages = history + [{"role": "user", "content": request.message}]
            response = client.chat.completions.create(
                model=request.model,
                messages=[{"role": "system", "content": system}] + messages,
                max_tokens=1024,
            )
            return {"response": response.choices[0].message.content}
        else:
            import anthropic
            client = anthropic.Anthropic(api_key=request.api_key)
            messages = history + [{"role": "user", "content": request.message}]
            response = client.messages.create(
                model=request.model,
                max_tokens=1024,
                system=system,
                messages=messages,
            )
            return {"response": response.content[0].text}

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)

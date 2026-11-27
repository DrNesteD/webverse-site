from fastapi import FastAPI
from pydantic import BaseModel, Field

app = FastAPI(title="WebVerse Python Recommender", version="1.0.0")

class RecommendationRequest(BaseModel):
    level: str = Field(default="beginner", pattern="^(beginner|intermediate|advanced)$")
    interest: str = Field(default="fullstack", pattern="^(fullstack|frontend|backend)$")

PATHS = {
    "frontend": ["HTML", "CSS", "Flexbox و CSS Grid", "Responsive Design", "JavaScript", "React", "TypeScript", "Jest"],
    "backend": ["HTML و CSS مقدماتی", "JavaScript", "Node.js", "Express.js", "API و REST", "SQL یا MongoDB", "Jest", "Deployment"],
    "fullstack": ["HTML", "CSS", "Flexbox و CSS Grid", "Responsive Design", "JavaScript", "React", "TypeScript", "Node.js و Express.js", "API و REST", "SQL یا MongoDB", "Git و GitHub", "Docker و Deployment"]
}

@app.get("/health")
def health():
    return {"status": "ok", "service": "python-recommender"}

@app.post("/recommend")
def recommend(payload: RecommendationRequest):
    items = PATHS[payload.interest]
    if payload.level == "intermediate":
        items = [item for item in items if item not in ["HTML", "CSS", "HTML و CSS مقدماتی"]]
    elif payload.level == "advanced":
        items = [item for item in items if item not in ["HTML", "CSS", "HTML و CSS مقدماتی", "JavaScript"]]
    return {
        "title": "مسیر پیشنهادی شما",
        "items": items,
        "note": f"این مسیر بر اساس سطح {'تازه‌کار' if payload.level == 'beginner' else 'متوسط' if payload.level == 'intermediate' else 'پیشرفته'} و هدف {'فرانت‌اند' if payload.interest == 'frontend' else 'بک‌اند' if payload.interest == 'backend' else 'فول‌استک'} ساخته شد."
    }

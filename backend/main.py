from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database import engine
import models
from routers import roadmaps

# Create DB tables
models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="CareerCoach API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # Allowing all origins for development
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(roadmaps.router)

@app.get("/")
def read_root():
    return {"message": "Welcome to the CareerCoach API"}

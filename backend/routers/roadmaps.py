from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from database import get_db
import models
import schemas
from services.groq_client import generate_roadmap

router = APIRouter(
    prefix="/roadmaps",
    tags=["Roadmaps"],
)

@router.post("/", response_model=dict)
def create_roadmap(request: schemas.RoadmapCreate, db: Session = Depends(get_db)):
    """
    Creates a new roadmap using Groq API and stores it in the database.
    """
    try:
        # Call Groq to generate roadmap
        roadmap_data = generate_roadmap(
            goal=request.goal,
            current_level=request.current_level,
            time_commitment=request.time_commitment
        )
        
        # NOTE: Here we would save it to the database using SQLAlchemy models
        # For simplicity in this demo, we'll store basic info and return the structured JSON.
        
        new_roadmap = models.Roadmap(
            # user_id=1, # Mock user id for now
            title=request.goal,
            status="active"
        )
        db.add(new_roadmap)
        db.commit()
        db.refresh(new_roadmap)
        
        # Save milestones
        for index, milestone_data in enumerate(roadmap_data.get("milestones", [])):
            new_milestone = models.Milestone(
                roadmap_id=new_roadmap.id,
                title=milestone_data.get("title", f"Milestone {index+1}"),
                description=milestone_data.get("description", ""),
                resources=milestone_data.get("resources", []),
                order=index
            )
            db.add(new_milestone)
            
        db.commit()
        
        return {
            "roadmap_id": new_roadmap.id,
            "title": new_roadmap.title,
            "milestones": roadmap_data.get("milestones", [])
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/")
def get_roadmaps(db: Session = Depends(get_db)):
    """
    Retrieves all roadmaps
    """
    roadmaps = db.query(models.Roadmap).all()
    return roadmaps

@router.get("/{roadmap_id}")
def get_roadmap_by_id(roadmap_id: int, db: Session = Depends(get_db)):
    """
    Retrieves a specific roadmap and its associated milestones.
    """
    roadmap = db.query(models.Roadmap).filter(models.Roadmap.id == roadmap_id).first()
    if not roadmap:
        raise HTTPException(status_code=404, detail="Roadmap not found")
    
    milestones = db.query(models.Milestone).filter(models.Milestone.roadmap_id == roadmap_id).order_by(models.Milestone.order).all()
    
    return {
        "id": roadmap.id,
        "title": roadmap.title,
        "status": roadmap.status,
        "created_at": roadmap.created_at,
        "milestones": milestones
    }

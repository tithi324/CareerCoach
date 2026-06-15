from pydantic import BaseModel
from typing import List, Optional, Any

class ResourceItem(BaseModel):
    title: str
    url: Optional[str] = None
    type: str # video, article, etc.

class MilestoneBase(BaseModel):
    title: str
    description: str
    resources: List[ResourceItem]
    order: int
    completed: bool = False

class RoadmapCreate(BaseModel):
    goal: str
    current_level: str
    time_commitment: str

from fastapi import APIRouter

from app.schemas.experience import ExperienceOut

router = APIRouter()

# TODO: replace with a real DB-backed query (see app/db/database.py + app/models/experience.py)
_PLACEHOLDER_EXPERIENCES = [
    {"id": 1, "title": "City Palace & Lake Pichola", "category": "Landmarks", "description": None, "image_url": None},
    {"id": 2, "title": "Traditional Rajasthani Performance", "category": "Culture", "description": None, "image_url": None},
    {"id": 3, "title": "Heritage Hotel Stay", "category": "Stays", "description": None, "image_url": None},
    {"id": 4, "title": "Sunset Boat Ride", "category": "Boat Rides", "description": None, "image_url": None},
    {"id": 5, "title": "Local Bazaar Walk", "category": "Local Gems", "description": None, "image_url": None},
]


@router.get("/", response_model=list[ExperienceOut])
def list_experiences():
    """Return all curated experiences. Wire this up to the database when ready."""
    return _PLACEHOLDER_EXPERIENCES

from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session

from app.db.database import get_db
from app.models.experience import Experience
from app.schemas.experience import ExperienceCreate, ExperienceOut

router = APIRouter()


@router.get("/", response_model=list[ExperienceOut])
def list_experiences(
    category: str | None = Query(default=None, description="Filter by experience category"),
    featured_only: bool = Query(default=False, description="Filter featured experiences"),
    db: Session = Depends(get_db),
):
    """Return all curated experiences stored in SQLite database."""
    query = db.query(Experience)
    if category:
        query = query.filter(Experience.category.ilike(f"%{category}%"))
    if featured_only:
        query = query.filter(Experience.is_featured == True)
    return query.order_by(Experience.id.asc()).all()


@router.get("/{experience_id}", response_model=ExperienceOut)
def get_experience(experience_id: int, db: Session = Depends(get_db)):
    """Fetch details of a single experience by ID."""
    experience = db.query(Experience).filter(Experience.id == experience_id).first()
    if not experience:
        raise HTTPException(status_code=404, detail="Experience not found")
    return experience


@router.post("/", response_model=ExperienceOut, status_code=201)
def create_experience(payload: ExperienceCreate, db: Session = Depends(get_db)):
    """Create a new curated experience entry."""
    new_exp = Experience(**payload.model_dump())
    db.add(new_exp)
    db.commit()
    db.refresh(new_exp)
    return new_exp


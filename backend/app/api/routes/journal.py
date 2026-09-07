from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.db.database import get_db
from app.models.journal import JournalStory
from app.schemas.journal import JournalOut

router = APIRouter()


@router.get("/", response_model=list[JournalOut])
def list_public_journal(db: Session = Depends(get_db)):
    """Return published journal stories for public site rendering."""
    return (
        db.query(JournalStory)
        .filter(JournalStory.is_published == True)
        .order_by(JournalStory.display_order.asc(), JournalStory.id.asc())
        .all()
    )

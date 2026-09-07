from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.db.database import get_db
from app.models.stay import Stay
from app.schemas.stay import StayOut

router = APIRouter()


@router.get("/", response_model=list[StayOut])
def list_public_stays(db: Session = Depends(get_db)):
    """Return active signature stays for public site rendering."""
    return (
        db.query(Stay)
        .filter(Stay.is_active == True)
        .order_by(Stay.display_order.asc(), Stay.id.asc())
        .all()
    )

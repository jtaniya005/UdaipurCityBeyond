from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.db.database import get_db
from app.models.dining import Dining
from app.schemas.dining import DiningOut

router = APIRouter()


@router.get("/", response_model=list[DiningOut])
def list_public_dining(db: Session = Depends(get_db)):
    """Return active dining experiences for public site rendering."""
    return db.query(Dining).order_by(Dining.display_order.asc(), Dining.id.asc()).all()

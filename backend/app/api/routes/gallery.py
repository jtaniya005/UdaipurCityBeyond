from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.db.database import get_db
from app.models.gallery import GalleryImage
from app.schemas.gallery import GalleryOut

router = APIRouter()


@router.get("/", response_model=list[GalleryOut])
def list_public_gallery(db: Session = Depends(get_db)):
    """Return gallery images for public site rendering."""
    return db.query(GalleryImage).order_by(GalleryImage.display_order.asc(), GalleryImage.id.asc()).all()

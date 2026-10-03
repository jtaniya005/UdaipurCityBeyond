from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.db.database import get_db
from app.models.package import Package
from app.schemas.package import PackageOut

router = APIRouter()


@router.get("/", response_model=list[PackageOut])
def get_public_packages(db: Session = Depends(get_db)):
    """Fetch active packages for public display."""
    return (
        db.query(Package)
        .filter(Package.is_active == True)
        .order_by(Package.display_order.asc(), Package.id.asc())
        .all()
    )

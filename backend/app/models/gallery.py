from sqlalchemy import Column, DateTime, Integer, String, func
from app.db.database import Base


class GalleryImage(Base):
    __tablename__ = "gallery"

    id = Column(Integer, primary_key=True, index=True)
    src = Column(String(500), nullable=False)
    alt = Column(String(255), nullable=True)
    display_order = Column(Integer, default=0)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

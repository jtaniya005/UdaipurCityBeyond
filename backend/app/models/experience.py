from sqlalchemy import Boolean, Column, DateTime, Integer, String, Text, func

from app.db.database import Base


class Experience(Base):
    __tablename__ = "experiences"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(200), nullable=False)
    category = Column(String(80), nullable=False)  # e.g. Landmarks, Culture, Stays, Boat Rides, Local Gems
    tagline = Column(String(255), nullable=True)
    location = Column(String(150), nullable=True)
    price_starting = Column(String(80), nullable=True)
    description = Column(Text, nullable=True)
    image_url = Column(String(500), nullable=True)
    is_featured = Column(Boolean, default=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())


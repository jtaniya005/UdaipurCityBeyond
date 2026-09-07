from sqlalchemy import Column, DateTime, Integer, String, Text, func
from app.db.database import Base


class Dining(Base):
    __tablename__ = "dining"

    id = Column(Integer, primary_key=True, index=True)
    category = Column(String(80), nullable=False)  # Lakeside, Rooftop, Home Kitchen
    title = Column(String(200), nullable=False)
    desc = Column(Text, nullable=True)
    img = Column(String(500), nullable=True)
    display_order = Column(Integer, default=0)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

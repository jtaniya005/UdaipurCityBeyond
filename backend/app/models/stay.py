from sqlalchemy import Boolean, Column, DateTime, Integer, String, Text, func
from app.db.database import Base


class Stay(Base):
    __tablename__ = "stays"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(200), nullable=False)
    desc = Column(Text, nullable=True)
    price = Column(String(100), nullable=True)
    img = Column(String(500), nullable=False)
    display_order = Column(Integer, default=0)
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

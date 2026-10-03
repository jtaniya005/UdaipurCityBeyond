from sqlalchemy import Boolean, Column, DateTime, Integer, String, Text, func
from app.db.database import Base


class Package(Base):
    __tablename__ = "packages"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(200), nullable=False)
    subtitle = Column(String(200), nullable=True)
    price = Column(String(100), nullable=False)
    unit = Column(String(100), default="per head")
    badge = Column(String(100), nullable=True)
    features = Column(Text, nullable=True)  # Comma separated or JSON string
    is_popular = Column(Boolean, default=False)
    display_order = Column(Integer, default=0)
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

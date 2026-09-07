from sqlalchemy import Boolean, Column, DateTime, Integer, String, Text, func
from app.db.database import Base


class JournalStory(Base):
    __tablename__ = "journal"

    id = Column(Integer, primary_key=True, index=True)
    tag = Column(String(80), nullable=False)
    title = Column(String(255), nullable=False)
    img = Column(String(500), nullable=False)
    content = Column(Text, nullable=True)
    is_published = Column(Boolean, default=True)
    display_order = Column(Integer, default=0)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

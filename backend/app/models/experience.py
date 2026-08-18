from sqlalchemy import Column, Integer, String, Text

from app.db.database import Base


class Experience(Base):
    __tablename__ = "experiences"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(200), nullable=False)
    category = Column(String(80), nullable=False)  # e.g. Landmarks, Culture, Stays, Boat Rides, Gems
    description = Column(Text, nullable=True)
    image_url = Column(String(500), nullable=True)

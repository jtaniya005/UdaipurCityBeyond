from sqlalchemy import Column, DateTime, Integer, String, Text, func

from app.db.database import Base


class Booking(Base):
    __tablename__ = "bookings"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(120), nullable=False)
    email = Column(String(200), nullable=False)
    phone = Column(String(50), nullable=True)
    travel_dates = Column(String(120), nullable=True)
    message = Column(Text, nullable=True)
    experience_id = Column(Integer, nullable=True)
    status = Column(String(50), default="pending")  # pending, contacted, confirmed, cancelled
    source = Column(String(50), default="contact_form")  # contact_form, experience_booking
    created_at = Column(DateTime(timezone=True), server_default=func.now())


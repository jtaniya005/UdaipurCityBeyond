from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session

from app.db.database import get_db
from app.models.booking import Booking
from app.schemas.booking import BookingCreate, BookingOut
from app.services.notifications import notify_concierge_new_lead

router = APIRouter()


@router.post("/", response_model=BookingOut, status_code=status.HTTP_201_CREATED)
def create_booking(payload: BookingCreate, db: Session = Depends(get_db)):
    """
    Receive an itinerary/experience booking request, persist in database,
    and trigger concierge team notification.
    """
    dates_value = payload.travel_dates or payload.dates
    db_booking = Booking(
        name=payload.name,
        email=payload.email,
        phone=payload.phone,
        travel_dates=dates_value,
        message=payload.message,
        experience_id=payload.experience_id,
        source=payload.source or "booking_modal",
    )
    db.add(db_booking)
    db.commit()
    db.refresh(db_booking)

    notify_concierge_new_lead(db_booking)

    return db_booking


@router.get("/", response_model=list[BookingOut])
def list_bookings(db: Session = Depends(get_db)):
    """List all submitted bookings/inquiries (for admin/concierge management)."""
    return db.query(Booking).order_by(Booking.created_at.desc()).all()


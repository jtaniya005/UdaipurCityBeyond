from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session

from app.db.database import get_db
from app.models.booking import Booking
from app.schemas.booking import BookingCreate, BookingOut
from app.services.notifications import notify_concierge_new_lead

router = APIRouter()


@router.post("/", response_model=BookingOut, status_code=status.HTTP_201_CREATED)
def submit_contact_form(payload: BookingCreate, db: Session = Depends(get_db)):
    """
    Handles the homepage contact/itinerary-request form.
    Persists lead into the database and triggers concierge email notification.
    """
    dates_value = payload.travel_dates or payload.dates
    db_lead = Booking(
        name=payload.name,
        email=payload.email,
        phone=payload.phone,
        travel_dates=dates_value,
        message=payload.message,
        source="contact_form",
    )
    db.add(db_lead)
    db.commit()
    db.refresh(db_lead)

    notify_concierge_new_lead(db_lead)

    return db_lead


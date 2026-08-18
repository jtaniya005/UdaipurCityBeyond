from fastapi import APIRouter

from app.schemas.booking import BookingCreate

router = APIRouter()


@router.post("/")
def submit_contact_form(payload: BookingCreate):
    """
    Handles the homepage contact/itinerary-request form.
    TODO: send a notification email via a service in app/services/,
    and/or store the lead using app/models/booking.py.
    """
    return {"status": "received", "name": payload.name}

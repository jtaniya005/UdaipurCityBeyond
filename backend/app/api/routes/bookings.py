from fastapi import APIRouter

from app.schemas.booking import BookingCreate

router = APIRouter()


@router.post("/")
def create_booking(booking: BookingCreate):
    """
    Receive an itinerary request.
    TODO: persist via SQLAlchemy (app/models/booking.py) and/or notify the
    concierge team (email/Slack) via a service in app/services/.
    """
    return {"received": True, "booking": booking}

import logging
from app.models.booking import Booking

logger = logging.getLogger("udaipur.notifications")


def notify_concierge_new_lead(booking: Booking):
    """
    Dispatches notifications to the concierge team when a new booking/contact form is received.
    Can be expanded to send email via SMTP/SendGrid or push to a Slack/WhatsApp webhook.
    """
    logger.info("================ NEW LEAD NOTIFICATION ================")
    logger.info(f"ID:           #{booking.id}")
    logger.info(f"Source:       {booking.source}")
    logger.info(f"Customer:     {booking.name} <{booking.email}>")
    if booking.phone:
        logger.info(f"Phone:        {booking.phone}")
    if booking.travel_dates:
        logger.info(f"Dates:        {booking.travel_dates}")
    if booking.experience_id:
        logger.info(f"Experience:   ID #{booking.experience_id}")
    if booking.message:
        logger.info(f"Message:      {booking.message}")
    logger.info("=======================================================")
    return True


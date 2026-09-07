from datetime import datetime
from pydantic import BaseModel, EmailStr, Field


class BookingCreate(BaseModel):
    name: str
    email: EmailStr
    phone: str | None = None
    dates: str | None = Field(default=None, alias="travel_dates")
    travel_dates: str | None = None
    message: str | None = None
    experience_id: int | None = None
    source: str | None = "contact_form"

    class Config:
        populate_by_name = True


class BookingOut(BaseModel):
    id: int
    name: str
    email: str
    phone: str | None = None
    travel_dates: str | None = None
    message: str | None = None
    experience_id: int | None = None
    status: str
    source: str
    created_at: datetime | None = None

    class Config:
        from_attributes = True


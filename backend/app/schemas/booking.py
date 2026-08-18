from pydantic import BaseModel, EmailStr


class BookingCreate(BaseModel):
    name: str
    email: EmailStr
    dates: str | None = None
    message: str | None = None


class BookingOut(BookingCreate):
    id: int

    class Config:
        from_attributes = True

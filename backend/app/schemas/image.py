from datetime import datetime
from pydantic import BaseModel


class ImageOut(BaseModel):
    id: int
    filename: str
    original_name: str
    url: str
    category: str
    size_bytes: int
    created_at: datetime | None = None

    class Config:
        from_attributes = True

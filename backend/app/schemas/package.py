from datetime import datetime
from pydantic import BaseModel


class PackageBase(BaseModel):
    name: str
    subtitle: str | None = None
    price: str
    unit: str = "per head"
    badge: str | None = None
    features: str | None = None
    is_popular: bool = False
    display_order: int = 0
    is_active: bool = True


class PackageCreate(PackageBase):
    pass


class PackageUpdate(BaseModel):
    name: str | None = None
    subtitle: str | None = None
    price: str | None = None
    unit: str | None = None
    badge: str | None = None
    features: str | None = None
    is_popular: bool | None = None
    display_order: int | None = None
    is_active: bool | None = None


class PackageOut(PackageBase):
    id: int
    created_at: datetime | None = None

    class Config:
        from_attributes = True

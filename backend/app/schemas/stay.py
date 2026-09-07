from pydantic import BaseModel


class StayBase(BaseModel):
    title: str
    desc: str | None = None
    price: str | None = None
    img: str
    display_order: int = 0
    is_active: bool = True


class StayCreate(StayBase):
    pass


class StayUpdate(BaseModel):
    title: str | None = None
    desc: str | None = None
    price: str | None = None
    img: str | None = None
    display_order: int | None = None
    is_active: bool | None = None


class StayOut(StayBase):
    id: int

    class Config:
        from_attributes = True

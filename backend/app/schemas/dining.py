from pydantic import BaseModel


class DiningBase(BaseModel):
    category: str
    title: str
    desc: str | None = None
    img: str | None = None
    display_order: int = 0


class DiningCreate(DiningBase):
    pass


class DiningUpdate(BaseModel):
    category: str | None = None
    title: str | None = None
    desc: str | None = None
    img: str | None = None
    display_order: int | None = None


class DiningOut(DiningBase):
    id: int

    class Config:
        from_attributes = True

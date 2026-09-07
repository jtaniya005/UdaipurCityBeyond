from pydantic import BaseModel


class JournalBase(BaseModel):
    tag: str
    title: str
    img: str
    content: str | None = None
    is_published: bool = True
    display_order: int = 0


class JournalCreate(JournalBase):
    pass


class JournalOut(JournalBase):
    id: int

    class Config:
        from_attributes = True

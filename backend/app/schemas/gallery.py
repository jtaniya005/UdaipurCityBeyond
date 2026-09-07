from pydantic import BaseModel


class GalleryBase(BaseModel):
    src: str
    alt: str | None = None
    display_order: int = 0


class GalleryCreate(GalleryBase):
    pass


class GalleryOut(GalleryBase):
    id: int

    class Config:
        from_attributes = True

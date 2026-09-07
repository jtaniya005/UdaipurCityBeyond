from pydantic import BaseModel


class ExperienceBase(BaseModel):
    title: str
    category: str
    tagline: str | None = None
    location: str | None = None
    price_starting: str | None = None
    description: str | None = None
    image_url: str | None = None
    is_featured: bool = False


class ExperienceCreate(ExperienceBase):
    pass


class ExperienceOut(ExperienceBase):
    id: int

    class Config:
        from_attributes = True


from pydantic import BaseModel


class ExperienceBase(BaseModel):
    title: str
    category: str
    description: str | None = None
    image_url: str | None = None


class ExperienceCreate(ExperienceBase):
    pass


class ExperienceOut(ExperienceBase):
    id: int

    class Config:
        from_attributes = True

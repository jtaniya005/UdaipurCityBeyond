from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    PROJECT_NAME: str = "UdaipurCityBeyond"
    ENVIRONMENT: str = "development"

    # Comma-separated list of allowed origins in .env, e.g.
    # CORS_ORIGINS=http://localhost:5173,https://udaipurcitybeyond.com
    CORS_ORIGINS: list[str] = ["http://localhost:5173"]

    DATABASE_URL: str = "sqlite:///./udaipurcitybeyond.db"

    class Config:
        env_file = ".env"


settings = Settings()

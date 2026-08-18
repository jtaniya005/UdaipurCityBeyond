from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import settings
from app.api.routes import experiences, bookings, contact

app = FastAPI(
    title="UdaipurCityBeyond API",
    description="Backend for the UdaipurCityBeyond travel experience site.",
    version="0.1.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(experiences.router, prefix="/api/experiences", tags=["experiences"])
app.include_router(bookings.router, prefix="/api/bookings", tags=["bookings"])
app.include_router(contact.router, prefix="/api/contact", tags=["contact"])


@app.get("/api/health", tags=["health"])
def health_check():
    return {"status": "ok"}

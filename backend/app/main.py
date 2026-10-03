import os
from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from app.api.routes import admin, auth, bookings, contact, dining, experiences, gallery, journal, packages, stays
from app.core.config import settings
from app.db.database import Base, SessionLocal, engine
from app.db.seed import seed_experiences

UPLOAD_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "uploads")
os.makedirs(UPLOAD_DIR, exist_ok=True)


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup: Create tables & seed database
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    try:
        seed_experiences(db)
    finally:
        db.close()
    yield
    # Shutdown logic if any


app = FastAPI(
    title="UdaipurCityBeyond API",
    description="Backend for the UdaipurCityBeyond travel experience site.",
    version="0.1.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.mount("/uploads", StaticFiles(directory=UPLOAD_DIR), name="uploads")

app.include_router(auth.router, prefix="/api/auth", tags=["auth"])
app.include_router(admin.router, prefix="/api/admin", tags=["admin"])
app.include_router(packages.router, prefix="/api/packages", tags=["packages"])
app.include_router(experiences.router, prefix="/api/experiences", tags=["experiences"])
app.include_router(stays.router, prefix="/api/stays", tags=["stays"])
app.include_router(dining.router, prefix="/api/dining", tags=["dining"])
app.include_router(gallery.router, prefix="/api/gallery", tags=["gallery"])
app.include_router(journal.router, prefix="/api/journal", tags=["journal"])
app.include_router(bookings.router, prefix="/api/bookings", tags=["bookings"])
app.include_router(contact.router, prefix="/api/contact", tags=["contact"])


@app.get("/api/health", tags=["health"])
def health_check():
    return {"status": "ok"}

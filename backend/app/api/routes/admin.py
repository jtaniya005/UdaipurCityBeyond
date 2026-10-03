import os
import uuid
from fastapi import APIRouter, Depends, File, HTTPException, UploadFile, status
from sqlalchemy.orm import Session

from app.core.auth import get_current_user
from app.db.database import get_db
from app.models.booking import Booking
from app.models.dining import Dining
from app.models.experience import Experience
from app.models.gallery import GalleryImage
from app.models.image import ImageMedia
from app.models.journal import JournalStory
from app.models.package import Package
from app.models.stay import Stay
from app.models.user import User
from app.schemas.booking import BookingOut
from app.schemas.dining import DiningCreate, DiningOut, DiningUpdate
from app.schemas.experience import ExperienceCreate, ExperienceOut
from app.schemas.gallery import GalleryCreate, GalleryOut
from app.schemas.image import ImageOut
from app.schemas.journal import JournalCreate, JournalOut
from app.schemas.package import PackageCreate, PackageOut, PackageUpdate
from app.schemas.stay import StayCreate, StayOut, StayUpdate

router = APIRouter(dependencies=[Depends(get_current_user)])

UPLOAD_DIR = os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))), "uploads")
os.makedirs(UPLOAD_DIR, exist_ok=True)


# ==========================================
# IMAGE MEDIA MANAGEMENT
# ==========================================
@router.post("/images/upload", response_model=ImageOut, status_code=status.HTTP_201_CREATED)
async def upload_image(file: UploadFile = File(...), db: Session = Depends(get_db)):
    """Upload an image file to local storage and index in database."""
    ext = os.path.splitext(file.filename)[1].lower()
    if ext not in [".jpg", ".jpeg", ".png", ".webp", ".gif", ".svg"]:
        raise HTTPException(status_code=400, detail="Invalid image file format")

    unique_filename = f"{uuid.uuid4().hex}{ext}"
    file_path = os.path.join(UPLOAD_DIR, unique_filename)

    contents = await file.read()
    with open(file_path, "wb") as f:
        f.write(contents)

    image_url = f"/uploads/{unique_filename}"
    db_img = ImageMedia(
        filename=unique_filename,
        original_name=file.filename or unique_filename,
        url=image_url,
        size_bytes=len(contents),
    )
    db.add(db_img)
    db.commit()
    db.refresh(db_img)
    return db_img


@router.get("/images", response_model=list[ImageOut])
def list_images(db: Session = Depends(get_db)):
    """List all uploaded image assets."""
    return db.query(ImageMedia).order_by(ImageMedia.created_at.desc()).all()


@router.delete("/images/{image_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_image(image_id: int, db: Session = Depends(get_db)):
    """Delete an uploaded image file and database record."""
    img = db.query(ImageMedia).filter(ImageMedia.id == image_id).first()
    if not img:
        raise HTTPException(status_code=404, detail="Image not found")

    file_path = os.path.join(UPLOAD_DIR, img.filename)
    if os.path.exists(file_path):
        try:
            os.remove(file_path)
        except OSError:
            pass

    db.delete(img)
    db.commit()
    return None


# ==========================================
# STAYS CRUD
# ==========================================
@router.get("/stays", response_model=list[StayOut])
def admin_list_stays(db: Session = Depends(get_db)):
    return db.query(Stay).order_by(Stay.display_order.asc(), Stay.id.asc()).all()


@router.post("/stays", response_model=StayOut, status_code=status.HTTP_201_CREATED)
def admin_create_stay(payload: StayCreate, db: Session = Depends(get_db)):
    new_stay = Stay(**payload.model_dump())
    db.add(new_stay)
    db.commit()
    db.refresh(new_stay)
    return new_stay


@router.put("/stays/{stay_id}", response_model=StayOut)
def admin_update_stay(stay_id: int, payload: StayUpdate, db: Session = Depends(get_db)):
    stay = db.query(Stay).filter(Stay.id == stay_id).first()
    if not stay:
        raise HTTPException(status_code=404, detail="Stay not found")
    for key, value in payload.model_dump(exclude_unset=True).items():
        setattr(stay, key, value)
    db.commit()
    db.refresh(stay)
    return stay


@router.delete("/stays/{stay_id}", status_code=status.HTTP_204_NO_CONTENT)
def admin_delete_stay(stay_id: int, db: Session = Depends(get_db)):
    stay = db.query(Stay).filter(Stay.id == stay_id).first()
    if not stay:
        raise HTTPException(status_code=404, detail="Stay not found")
    db.delete(stay)
    db.commit()
    return None


# ==========================================
# EXPERIENCES CRUD
# ==========================================
@router.get("/experiences", response_model=list[ExperienceOut])
def admin_list_experiences(db: Session = Depends(get_db)):
    return db.query(Experience).order_by(Experience.id.asc()).all()


@router.post("/experiences", response_model=ExperienceOut, status_code=status.HTTP_201_CREATED)
def admin_create_experience(payload: ExperienceCreate, db: Session = Depends(get_db)):
    exp = Experience(**payload.model_dump())
    db.add(exp)
    db.commit()
    db.refresh(exp)
    return exp


@router.put("/experiences/{exp_id}", response_model=ExperienceOut)
def admin_update_experience(exp_id: int, payload: ExperienceCreate, db: Session = Depends(get_db)):
    exp = db.query(Experience).filter(Experience.id == exp_id).first()
    if not exp:
        raise HTTPException(status_code=404, detail="Experience not found")
    for key, value in payload.model_dump().items():
        setattr(exp, key, value)
    db.commit()
    db.refresh(exp)
    return exp


@router.delete("/experiences/{exp_id}", status_code=status.HTTP_204_NO_CONTENT)
def admin_delete_experience(exp_id: int, db: Session = Depends(get_db)):
    exp = db.query(Experience).filter(Experience.id == exp_id).first()
    if not exp:
        raise HTTPException(status_code=404, detail="Experience not found")
    db.delete(exp)
    db.commit()
    return None


# ==========================================
# DINING CRUD
# ==========================================
@router.get("/dining", response_model=list[DiningOut])
def admin_list_dining(db: Session = Depends(get_db)):
    return db.query(Dining).order_by(Dining.display_order.asc(), Dining.id.asc()).all()


@router.post("/dining", response_model=DiningOut, status_code=status.HTTP_201_CREATED)
def admin_create_dining(payload: DiningCreate, db: Session = Depends(get_db)):
    dining = Dining(**payload.model_dump())
    db.add(dining)
    db.commit()
    db.refresh(dining)
    return dining


@router.put("/dining/{dining_id}", response_model=DiningOut)
def admin_update_dining(dining_id: int, payload: DiningUpdate, db: Session = Depends(get_db)):
    dining = db.query(Dining).filter(Dining.id == dining_id).first()
    if not dining:
        raise HTTPException(status_code=404, detail="Dining venue not found")
    for key, value in payload.model_dump(exclude_unset=True).items():
        setattr(dining, key, value)
    db.commit()
    db.refresh(dining)
    return dining


@router.delete("/dining/{dining_id}", status_code=status.HTTP_204_NO_CONTENT)
def admin_delete_dining(dining_id: int, db: Session = Depends(get_db)):
    dining = db.query(Dining).filter(Dining.id == dining_id).first()
    if not dining:
        raise HTTPException(status_code=404, detail="Dining venue not found")
    db.delete(dining)
    db.commit()
    return None


# ==========================================
# GALLERY CRUD
# ==========================================
@router.get("/gallery", response_model=list[GalleryOut])
def admin_list_gallery(db: Session = Depends(get_db)):
    return db.query(GalleryImage).order_by(GalleryImage.display_order.asc(), GalleryImage.id.asc()).all()


@router.post("/gallery", response_model=GalleryOut, status_code=status.HTTP_201_CREATED)
def admin_create_gallery(payload: GalleryCreate, db: Session = Depends(get_db)):
    item = GalleryImage(**payload.model_dump())
    db.add(item)
    db.commit()
    db.refresh(item)
    return item


@router.delete("/gallery/{item_id}", status_code=status.HTTP_204_NO_CONTENT)
def admin_delete_gallery(item_id: int, db: Session = Depends(get_db)):
    item = db.query(GalleryImage).filter(GalleryImage.id == item_id).first()
    if not item:
        raise HTTPException(status_code=404, detail="Gallery item not found")
    db.delete(item)
    db.commit()
    return None


# ==========================================
# JOURNAL CRUD
# ==========================================
@router.get("/journal", response_model=list[JournalOut])
def admin_list_journal(db: Session = Depends(get_db)):
    return db.query(JournalStory).order_by(JournalStory.display_order.asc(), JournalStory.id.asc()).all()


@router.post("/journal", response_model=JournalOut, status_code=status.HTTP_201_CREATED)
def admin_create_journal(payload: JournalCreate, db: Session = Depends(get_db)):
    story = JournalStory(**payload.model_dump())
    db.add(story)
    db.commit()
    db.refresh(story)
    return story


@router.delete("/journal/{story_id}", status_code=status.HTTP_204_NO_CONTENT)
def admin_delete_journal(story_id: int, db: Session = Depends(get_db)):
    story = db.query(JournalStory).filter(JournalStory.id == story_id).first()
    if not story:
        raise HTTPException(status_code=404, detail="Journal story not found")
    db.delete(story)
    db.commit()
    return None


# ==========================================
# PACKAGES CRUD
# ==========================================
@router.get("/packages", response_model=list[PackageOut])
def admin_list_packages(db: Session = Depends(get_db)):
    return db.query(Package).order_by(Package.display_order.asc(), Package.id.asc()).all()


@router.post("/packages", response_model=PackageOut, status_code=status.HTTP_201_CREATED)
def admin_create_package(payload: PackageCreate, db: Session = Depends(get_db)):
    pkg = Package(**payload.model_dump())
    db.add(pkg)
    db.commit()
    db.refresh(pkg)
    return pkg


@router.put("/packages/{pkg_id}", response_model=PackageOut)
def admin_update_package(pkg_id: int, payload: PackageUpdate, db: Session = Depends(get_db)):
    pkg = db.query(Package).filter(Package.id == pkg_id).first()
    if not pkg:
        raise HTTPException(status_code=404, detail="Package not found")
    for key, value in payload.model_dump(exclude_unset=True).items():
        setattr(pkg, key, value)
    db.commit()
    db.refresh(pkg)
    return pkg


@router.delete("/packages/{pkg_id}", status_code=status.HTTP_204_NO_CONTENT)
def admin_delete_package(pkg_id: int, db: Session = Depends(get_db)):
    pkg = db.query(Package).filter(Package.id == pkg_id).first()
    if not pkg:
        raise HTTPException(status_code=404, detail="Package not found")
    db.delete(pkg)
    db.commit()
    return None


# ==========================================
# INBOX / REQUESTS MANAGEMENT
# ==========================================
@router.get("/bookings", response_model=list[BookingOut])
def admin_list_bookings(status_filter: str | None = None, db: Session = Depends(get_db)):
    query = db.query(Booking)
    if status_filter:
        query = query.filter(Booking.status == status_filter)
    return query.order_by(Booking.created_at.desc()).all()


@router.patch("/bookings/{booking_id}/status", response_model=BookingOut)
def admin_update_booking_status(booking_id: int, status: str, db: Session = Depends(get_db)):
    if status not in ["new", "contacted", "closed", "pending"]:
        raise HTTPException(status_code=400, detail="Invalid status option")
    booking = db.query(Booking).filter(Booking.id == booking_id).first()
    if not booking:
        raise HTTPException(status_code=404, detail="Booking inquiry not found")
    booking.status = status
    db.commit()
    db.refresh(booking)
    return booking


@router.delete("/bookings/{booking_id}", status_code=status.HTTP_204_NO_CONTENT)
def admin_delete_booking(booking_id: int, db: Session = Depends(get_db)):
    booking = db.query(Booking).filter(Booking.id == booking_id).first()
    if not booking:
        raise HTTPException(status_code=404, detail="Booking inquiry not found")
    db.delete(booking)
    db.commit()
    return None

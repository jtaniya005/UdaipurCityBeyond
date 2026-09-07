import logging
from sqlalchemy.orm import Session

from app.core.auth import hash_password
from app.models.dining import Dining
from app.models.experience import Experience
from app.models.gallery import GalleryImage
from app.models.journal import JournalStory
from app.models.stay import Stay
from app.models.user import User

logger = logging.getLogger(__name__)

INITIAL_EXPERIENCES = [
    {
        "title": "Iconic Landmarks",
        "category": "Landmarks",
        "tagline": "City Palace, Lake Pichola & timeless views",
        "location": "Old City, Udaipur",
        "price_starting": "₹2,500 / person",
        "description": "Explore 400 years of royal heritage at the City Palace complex followed by a private heritage boat voyage to Jagmandir Island.",
        "image_url": "/images/image-bf13cf75.jpg",
        "is_featured": True
    },
    {
        "title": "Vibrant Culture",
        "category": "Culture",
        "tagline": "Traditional performances, festivals & local heritage",
        "location": "Gangaur Ghat",
        "price_starting": "₹800 / person",
        "description": "Immerse yourself in authentic Marwari folk arts inside a historic 18th-century haveli overlooking the ghats.",
        "image_url": "/images/image-d368db33.jpg",
        "is_featured": True
    },
    {
        "title": "Luxury Stays",
        "category": "Stays",
        "tagline": "Heritage hotels & royal hospitality",
        "location": "Lakefront Ghats",
        "price_starting": "₹15,000 / night",
        "description": "Rest in restored royal quarters featuring hand-carved Jharokhas, marble courtyards, and panoramic rooftop views.",
        "image_url": "/images/image-e9d1095d.jpg",
        "is_featured": True
    },
    {
        "title": "Sunset Boat Rides",
        "category": "Boat Rides",
        "tagline": "Magical evenings on Lake Pichola",
        "location": "Lake Pichola",
        "price_starting": "₹4,000 / couple",
        "description": "Glide through the quiet waters as dusk paints the Palaces in hues of amber and rose gold with refreshing traditional drinks.",
        "image_url": "/images/image-64ed449d.jpg",
        "is_featured": True
    },
    {
        "title": "Local Gems",
        "category": "Local Gems",
        "tagline": "Hidden places, local bites & unique finds",
        "location": "Clock Tower & Hathi Pol",
        "price_starting": "₹1,500 / person",
        "description": "Guided walking tour through bustling alleyways meets master craftsmen painting traditional Pichwai art and blending authentic spices.",
        "image_url": "/images/image-0a3a439b.jpg",
        "is_featured": True
    }
]

INITIAL_STAYS = [
    {
        "title": "The Lake-Facing Haveli Suite",
        "desc": "A restored 19th-century haveli on Pichola's eastern ghats, five rooms, one rooftop table.",
        "price": "From ₹32,000 / night",
        "img": "/images/image-e7f9a4e3.jpg",
        "display_order": 1,
    },
    {
        "title": "The Floating Palace Retreat",
        "desc": "A private island stay reached only by boat — the city's most requested address.",
        "price": "From ₹68,000 / night",
        "img": "/images/image-babc2007.jpg",
        "display_order": 2,
    },
    {
        "title": "Garden Courtyard Retreat",
        "desc": "A quieter option outside the old city, wrapped in mango orchards and open sky.",
        "price": "From ₹19,000 / night",
        "img": "/images/image-b4826d87.jpg",
        "display_order": 3,
    },
]

INITIAL_DINING = [
    {
        "category": "Lakeside",
        "title": "Sunset Tasting Table",
        "desc": "A private table at the water's edge as the City Palace turns gold.",
        "img": "/images/image-babc2007.jpg",
        "display_order": 1,
    },
    {
        "category": "Rooftop",
        "title": "Old City Rooftop Grill",
        "desc": "Kebabs, cocktails, and the whole skyline of domes below you.",
        "img": "/images/image-09ed3040.jpg",
        "display_order": 2,
    },
    {
        "category": "Home Kitchen",
        "title": "A Family's Rajasthani Thali",
        "desc": "Lunch in a local home — dal baati, gatte ki sabzi, and stories.",
        "img": "/images/image-32ce632c.jpg",
        "display_order": 3,
    },
]

INITIAL_GALLERY = [
    {"src": "/images/image-e567bff8.jpg", "alt": "Lake Palace at dusk", "display_order": 1},
    {"src": "/images/image-157784a4.jpg", "alt": "City Palace architecture", "display_order": 2},
    {"src": "/images/image-baeccea7.jpg", "alt": "Traditional Haveli facade", "display_order": 3},
    {"src": "/images/image-e7ed55a3.jpg", "alt": "Detailed stone carving", "display_order": 4},
    {"src": "/images/image-7f980244.jpg", "alt": "Lake Pichola views", "display_order": 5},
]

INITIAL_JOURNAL = [
    {
        "tag": "Heritage",
        "title": "Inside the City Palace: eleven courtyards, one dynasty",
        "img": "/images/image-b56b8922.jpg",
        "content": "Discover four centuries of royal architecture, Mewar history, and panoramic balcony views.",
        "display_order": 1,
    },
    {
        "tag": "Old City",
        "title": "Getting gently lost in the blue-washed lanes",
        "img": "/images/image-84067c05.jpg",
        "content": "A guide through hidden havelis, artisan workshops, and local tea stalls.",
        "display_order": 2,
    },
    {
        "tag": "Nature",
        "title": "Fateh Sagar: Udaipur's quieter lake",
        "img": "/images/image-21720230.jpg",
        "content": "Experience the peaceful shores, island parks, and mountain backdrops of Fateh Sagar Lake.",
        "display_order": 3,
    },
]


def seed_experiences(db: Session):
    """Populates the database with initial experiences, stays, dining, gallery, and admin user."""
    # 1. Seed Admin User
    admin_email = "admin@udaipurcitybeyond.com"
    existing_user = db.query(User).filter(User.email == admin_email).first()
    if not existing_user:
        logger.info(f"Seeding default admin user ({admin_email})...")
        admin_user = User(
            email=admin_email,
            password_hash=hash_password("RoyalUdaipur2026!"),
            full_name="Udaipur Concierge Admin",
            is_admin=True,
        )
        db.add(admin_user)
        db.commit()

    # 2. Seed Experiences
    if db.query(Experience).count() == 0:
        for exp in INITIAL_EXPERIENCES:
            db.add(Experience(**exp))
        db.commit()

    # 3. Seed Stays
    if db.query(Stay).count() == 0:
        for s in INITIAL_STAYS:
            db.add(Stay(**s))
        db.commit()

    # 4. Seed Dining
    if db.query(Dining).count() == 0:
        for d in INITIAL_DINING:
            db.add(Dining(**d))
        db.commit()

    # 5. Seed Gallery
    if db.query(GalleryImage).count() == 0:
        for g in INITIAL_GALLERY:
            db.add(GalleryImage(**g))
        db.commit()

    # 6. Seed Journal
    if db.query(JournalStory).count() == 0:
        for j in INITIAL_JOURNAL:
            db.add(JournalStory(**j))
        db.commit()

    logger.info("Database seeding check complete.")


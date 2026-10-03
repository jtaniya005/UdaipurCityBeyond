import logging
from sqlalchemy.orm import Session

from app.core.auth import hash_password
from app.models.dining import Dining
from app.models.experience import Experience
from app.models.gallery import GalleryImage
from app.models.journal import JournalStory
from app.models.package import Package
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
        "is_featured": True,
    },
    {
        "title": "Vibrant Culture",
        "category": "Culture",
        "tagline": "Traditional performances, festivals & local heritage",
        "location": "Gangaur Ghat",
        "price_starting": "₹800 / person",
        "description": "Immerse yourself in authentic Marwari folk arts inside a historic 18th-century haveli overlooking the ghats.",
        "image_url": "/images/image-d368db33.jpg",
        "is_featured": True,
    },
    {
        "title": "Boutique Stays & Scenic Villas",
        "category": "Stays",
        "tagline": "Handpicked stays & MAP Plan meals",
        "location": "Badi, Rampura & Old City",
        "price_starting": "₹8,999 / person",
        "description": "Rest in handpicked boutique stays and scenic villas featuring AC rooms, mountain view courtyards, and acoustic bonfire lawns.",
        "image_url": "/images/image-e9d1095d.jpg",
        "is_featured": True,
    },
    {
        "title": "Sunset Boat Rides",
        "category": "Boat Rides",
        "tagline": "Magical evenings on Lake Pichola",
        "location": "Lake Pichola",
        "price_starting": "Included in Package",
        "description": "Glide through the quiet waters as dusk paints the Palaces in hues of amber and rose gold with refreshing traditional drinks.",
        "image_url": "/images/image-64ed449d.jpg",
        "is_featured": True,
    },
    {
        "title": "Local Food Crawl",
        "category": "Local Gems",
        "tagline": "Fateh Sagar & Old City Street Food",
        "location": "Fateh Sagar & Clock Tower",
        "price_starting": "Included in Package",
        "description": "Guided street food crawl meeting master craftsmen, tasting kulhad coffee, kachori stalls, and authentic local bites.",
        "image_url": "/images/image-0a3a439b.jpg",
        "is_featured": True,
    },
]

INITIAL_PACKAGES = [
    {
        "name": "Triple Sharing",
        "subtitle": "3 friends sharing 1 room",
        "price": "₹8,999",
        "unit": "per head",
        "badge": "Popular for Groups",
        "features": "3 Nights Boutique Stay / Villa, 6 Meals (3 Breakfasts + 3 Dinners), AC Tempo Traveller (Full 4 Days), Lake Pichola Sunset Boat Ride, Bagore Ki Haveli Show Tickets, Live Acoustic & Bonfire Night, Bahubali Hills Sunrise Trek, 24/7 On-Ground Trip Hosts",
        "is_popular": False,
        "display_order": 1,
    },
    {
        "name": "Double Sharing",
        "subtitle": "2 people in 1 room (Couples / Duos)",
        "price": "₹10,499",
        "unit": "per head",
        "badge": "Most Popular",
        "features": "3 Nights Boutique Stay / Villa, 6 Meals (3 Breakfasts + 3 Dinners), AC Tempo Traveller (Full 4 Days), Lake Pichola Sunset Boat Ride, Bagore Ki Haveli Show Tickets, Live Acoustic & Bonfire Night, Bahubali Hills Sunrise Trek, 24/7 On-Ground Trip Hosts",
        "is_popular": True,
        "display_order": 2,
    },
    {
        "name": "Single Private Room",
        "subtitle": "1 person in private room (Solo Travelers)",
        "price": "₹13,999",
        "unit": "per head",
        "badge": "Solo Luxury",
        "features": "3 Nights Private Room Stay, 6 Meals (3 Breakfasts + 3 Dinners), AC Tempo Traveller (Full 4 Days), Lake Pichola Sunset Boat Ride, Bagore Ki Haveli Show Tickets, Live Acoustic & Bonfire Night, Bahubali Hills Sunrise Trek, 24/7 On-Ground Trip Hosts",
        "is_popular": False,
        "display_order": 3,
    },
]

INITIAL_STAYS = [
    {
        "title": "Badi & Rampura Scenic Villa Retreat",
        "desc": "Nestled near Badi Lake with open courtyards, mountain views, lawn area for acoustic bonfire nights, and spacious AC rooms.",
        "price": "Includes MAP Plan (Breakfast & Dinner)",
        "img": "/images/image-b4826d87.jpg",
        "display_order": 1,
    },
    {
        "title": "Old City Heritage Haveli",
        "desc": "A restored heritage property featuring lake-view balconies, traditional jharokhas, and rooftop group dining under the stars.",
        "price": "Includes MAP Plan (Breakfast & Dinner)",
        "img": "/images/image-e7f9a4e3.jpg",
        "display_order": 2,
    },
    {
        "title": "Lakeside Boutique Retreat",
        "desc": "Charming boutique stays with lawn access, terrace sunset lounges, and 24/7 resident host support.",
        "price": "Includes MAP Plan (Breakfast & Dinner)",
        "img": "/images/image-babc2007.jpg",
        "display_order": 3,
    },
]

INITIAL_DINING = [
    {
        "category": "Included Daily (MAP Plan)",
        "title": "Daily Fresh Buffet Breakfast",
        "desc": "Hot, freshly cooked Rajasthani & continental breakfast options served every morning at our stay before daily explorations.",
        "img": "/images/image-babc2007.jpg",
        "display_order": 1,
    },
    {
        "category": "Included Daily (MAP Plan)",
        "title": "Homestyle Group Dinners",
        "desc": "Hearty, authentic homestyle dinners served at our stay’s courtyard or terrace — dal baati churma, seasonal gravies, fresh rotis, & sweets.",
        "img": "/images/image-09ed3040.jpg",
        "display_order": 2,
    },
    {
        "category": "Curated Food Crawl",
        "title": "Fateh Sagar & Old City Food Walk",
        "desc": "Evening group food crawl exploring Udaipur’s legendary kulhad coffee, kachori stalls, and street delights along the lake promenade.",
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
    """Populates database with initial packages, experiences, stays, dining, gallery, and admin user."""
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

    # 2. Seed Packages
    if db.query(Package).count() == 0:
        for pkg in INITIAL_PACKAGES:
            db.add(Package(**pkg))
        db.commit()

    # 3. Seed Experiences
    if db.query(Experience).count() == 0:
        for exp in INITIAL_EXPERIENCES:
            db.add(Experience(**exp))
        db.commit()

    # 4. Seed Stays
    if db.query(Stay).count() == 0:
        for s in INITIAL_STAYS:
            db.add(Stay(**s))
        db.commit()

    # 5. Seed Dining
    if db.query(Dining).count() == 0:
        for d in INITIAL_DINING:
            db.add(Dining(**d))
        db.commit()

    # 6. Seed Gallery
    if db.query(GalleryImage).count() == 0:
        for g in INITIAL_GALLERY:
            db.add(GalleryImage(**g))
        db.commit()

    # 7. Seed Journal
    if db.query(JournalStory).count() == 0:
        for j in INITIAL_JOURNAL:
            db.add(JournalStory(**j))
        db.commit()

    logger.info("Database seeding check complete.")

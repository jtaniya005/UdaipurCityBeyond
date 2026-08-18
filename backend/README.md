# UdaipurCityBeyond — Backend

FastAPI skeleton for the site's API. Routes are stubbed with `TODO`s —
wire them up to the DB models and a real notification service when ready.

## Run locally

```bash
python -m venv venv
source venv/bin/activate      # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
uvicorn app.main:app --reload --port 8000
```

Docs at http://localhost:8000/docs · Health check at `/api/health`.

## Structure

```
app/
  main.py              # FastAPI app, CORS, router registration
  core/
    config.py          # env-driven settings (pydantic-settings)
  api/routes/
    experiences.py     # GET /api/experiences
    bookings.py         # POST /api/bookings
    contact.py          # POST /api/contact  (homepage form)
  models/               # SQLAlchemy ORM models
    experience.py
    booking.py
  schemas/              # Pydantic request/response schemas
    experience.py
    booking.py
  services/
    notifications.py   # placeholder for email/Slack notifications
  db/
    database.py         # SQLAlchemy engine/session + Base
```

## Next steps

- Swap the placeholder list in `experiences.py` for a real query against
  `models/experience.py` (create tables with `Base.metadata.create_all(engine)`
  or add Alembic migrations).
- Persist bookings/contact submissions using `models/booking.py`.
- Implement `services/notifications.py` to email the concierge team on
  new leads.

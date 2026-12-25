from datetime import date
from fastapi import APIRouter
from app.db import get_connection

router = APIRouter()

LIST_SQL = """
SELECT id, magnitude, occurred_at, place, latitude, longitude, depth_km, url
FROM earthquakes
WHERE occurred_at < %(end)s::date + 1
AND occurred_at >= %(start)s::date
AND magnitude >= %(min_magnitude)s::float
ORDER BY occurred_at DESC
LIMIT 1000
"""

@router.get("/earthquakes")
def list_earthquakes(start: date, end: date, min_magnitude: float = 2.5):
    filters = {"start": start, "end": end, "min_magnitude": min_magnitude}
    with get_connection() as connection:
        return connection.execute(LIST_SQL, filters).fetchall()

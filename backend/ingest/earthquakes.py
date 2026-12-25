import os
from datetime import datetime, timezone

import httpx
import psycopg

FEED_URL = "https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/2.5_week.geojson"
DATABASE_URL = os.environ.get(
    "DATABASE_URL",
    "postgresql://terrawatch:localdev@localhost:5432/terrawatch",
)
ALLOWED_NETWORKS = {"us", "hv"}

SAVE_SQL = """
INSERT INTO earthquakes
    (id, magnitude, occurred_at, place, latitude, longitude, depth_km, updated_at, url)
VALUES
    (%(id)s, %(magnitude)s, %(occurred_at)s, %(place)s, %(latitude)s, %(longitude)s, %(depth_km)s, %(updated_at)s, %(url)s)
ON CONFLICT (id) DO UPDATE SET
    magnitude = EXCLUDED.magnitude,
    occurred_at = EXCLUDED.occurred_at,
    place = EXCLUDED.place,
    latitude = EXCLUDED.latitude,
    longitude = EXCLUDED.longitude,
    depth_km = EXCLUDED.depth_km,
    updated_at = EXCLUDED.updated_at,
    url = EXCLUDED.url
"""

def to_datetime(milliseconds):
    return datetime.fromtimestamp(milliseconds / 1000, tz=timezone.utc)

def to_row(feature):
    properties = feature["properties"]
    longitude, latitude, depth_km = feature["geometry"]["coordinates"]
    return {
        "id": feature["id"],
        "magnitude": properties["mag"],
        "occurred_at": to_datetime(properties["time"]),
        "place": properties["place"],
        "latitude": latitude,
        "longitude": longitude,
        "depth_km": depth_km,
        "updated_at": to_datetime(properties["updated"]),
        "url": properties["url"]
    }

def main():
    response = httpx.get(FEED_URL, timeout=30)
    response.raise_for_status()
    features = response.json()["features"]

    rows = [to_row(f) for f in features if f["properties"]["net"] in ALLOWED_NETWORKS]

    with psycopg.connect(DATABASE_URL) as connection:
        with connection.cursor() as cursor:
            cursor.executemany(SAVE_SQL, rows)

    print(f"Downloaded {len(features)}, saved {len(rows)}")


if __name__ == "__main__":
    main()

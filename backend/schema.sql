CREATE TABLE earthquakes (
    id TEXT PRIMARY KEY,
    magnitude DOUBLE PRECISION,
    occurred_at TIMESTAMPTZ NOT NULL,
    place TEXT,
    latitude DOUBLE PRECISION NOT NULL,
    longitude DOUBLE PRECISION NOT NULL,
    depth_km DOUBLE PRECISION,
    updated_at TIMESTAMPTZ NOT NULL,
    url TEXT
);

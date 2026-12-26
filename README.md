# TerraWatch

An interactive map of recent earthquakes, updated every six hours from U.S. Geological Survey data.

**[Live site](https://terra-watch-chi.vercel.app/)** (the first load can take about a minute while the free API server wakes up)

![TerraWatch map](docs/screenshot.png)

## Features

- World map with earthquakes sized by magnitude
- Filters for time period and magnitude
- Earthquake details and a daily chart

## How it works

1. GitHub Actions runs a Python script that downloads USGS data.
2. The script saves it in PostgreSQL, updating revised earthquakes.
3. A FastAPI backend serves it as a REST API.
4. A Next.js page draws the map and chart.

## Built with

Next.js, React, TypeScript, Tailwind CSS, MapLibre, Recharts, FastAPI, PostgreSQL, Docker, GitHub Actions, Vercel, Render, Neon

## Run it locally

You need Docker, Python 3.11+ and Node 20.9+. Run the following commands and open http://localhost:3000.

```bash
docker compose up -d --build
docker compose exec -T db psql -U terrawatch < backend/schema.sql
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python ingest/earthquakes.py
cd ../frontend
npm install
npm run dev
```

## Data

See [DATA_SOURCES.md](DATA_SOURCES.md).

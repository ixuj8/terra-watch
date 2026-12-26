from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import os

from app.routes.earthquakes import router as earthquakes_router

FRONTEND_URL = os.environ.get("FRONTEND_URL", "http://localhost:3000")

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=[FRONTEND_URL],
    allow_methods=["GET"],
)
app.include_router(earthquakes_router)

@app.get("/health")
async def health():
    return {"status": "ok"}

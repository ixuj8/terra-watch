from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routes.earthquakes import router as earthquakes_router

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_methods=["GET"],
)
app.include_router(earthquakes_router)

@app.get("/health")
async def health():
    return {"status": "ok"}

from fastapi import Depends, FastAPI
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import text
from sqlalchemy.ext.asyncio import AsyncSession

from app.api import api_router
from app.database import get_db

app = FastAPI(
    title="Kobio ERP API",
    description="Modern ERP solution for SMEs",
    version="0.1.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(api_router)


@app.get("/")
async def root():
    return {"message": "Welcome to Kobio ERP API"}


@app.get("/health")
async def health_check():
    return {"status": "ok", "service": "kobio-erp-api"}


@app.get("/db-health")
async def db_health_check(db: AsyncSession = Depends(get_db)):
    try:
        result = await db.execute(text("SELECT 1"))
        return {"status": "ok", "database": "connected", "result": result.scalar()}
    except Exception as e:
        return {
            "status": "error",
            "database": "connection_failed",
            "detail": str(e),
        }
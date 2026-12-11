from sqlalchemy.ext.asyncio import create_async_engine, async_sessionmaker, AsyncSession
from sqlalchemy.orm import declarative_base
from app.config import settings

# Asenkron motorumuzu (engine) oluşturuyoruz
engine = create_async_engine(
    settings.DATABASE_URL,
    echo=True, # Terminalde SQL sorgularını görmek için (geliştirme aşamasında True, production'da False yapılır)
    future=True
)

# Veritabanı oturumlarını (session) yönetecek fabrika
AsyncSessionLocal = async_sessionmaker(
    bind=engine,
    class_=AsyncSession,
    expire_on_commit=False,
    autocommit=False,
    autoflush=False
)

# Modellerimiz için temel sınıf (Base)
Base = declarative_base()

# Endpoint'lerde kullanacağımız Dependency (Bağımlılık)
async def get_db():
    async with AsyncSessionLocal() as session:
        try:
            yield session
        finally:
            await session.close()
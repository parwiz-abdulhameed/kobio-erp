from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    # .env dosyasının konumunu belirtiyoruz (backend'den bir üst klasör)
    model_config = SettingsConfigDict(
        env_file="../.env", 
        env_file_encoding="utf-8",
        extra="ignore"
    )

    # Veritabanı Ayarları
    DATABASE_URL: str
    POSTGRES_USER: str
    POSTGRES_PASSWORD: str
    POSTGRES_DB: str
    POSTGRES_HOST: str
    POSTGRES_PORT: int

    # JWT Ayarları
    JWT_SECRET: str
    JWT_ALGORITHM: str
    ACCESS_TOKEN_EXPIRE_MINUTES: int

    # CORS
    BACKEND_CORS_ORIGINS: str

# Ayarları uygulama genelinde kullanmak için bir örnek oluşturuyoruz
settings = Settings()
from datetime import datetime
from pydantic import BaseModel, ConfigDict

class ProductBase(BaseModel):
    name: str
    sku: str
    description: str | None = None
    price: float
    stock_quantity: int

class ProductCreate(ProductBase):
    pass

class ProductUpdate(ProductBase):
    pass

class ProductRead(ProductBase):
    id: int
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)
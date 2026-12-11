from datetime import datetime
from pydantic import BaseModel, ConfigDict
from typing import List
from app.schemas.product import ProductRead
from app.schemas.customer import CustomerRead

class OrderItemCreate(BaseModel):
    product_id: int
    quantity: int

class OrderCreate(BaseModel):
    customer_id: int
    items: List[OrderItemCreate]

class OrderItemRead(BaseModel):
    id: int
    product_id: int
    quantity: int
    unit_price: float
    product: ProductRead | None = None 

    model_config = ConfigDict(from_attributes=True)

class OrderRead(BaseModel):
    id: int
    customer_id: int
    total_amount: float
    status: str
    created_at: datetime
    items: List[OrderItemRead]
    customer: CustomerRead | None = None # <-- dict yerine gerçek şemayı verdik

    model_config = ConfigDict(from_attributes=True)
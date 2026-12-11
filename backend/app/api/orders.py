from typing import Annotated, List
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.orm import selectinload
from sqlalchemy.ext.asyncio import AsyncSession

from app.api.deps import CurrentUser
from app.database import get_db
from app.models.order import Order, OrderItem
from app.models.product import Product
from app.models.customer import Customer
from app.schemas.order import OrderCreate, OrderRead

router = APIRouter(prefix="/orders", tags=["orders"])

@router.get("/", response_model=List[OrderRead])
async def get_orders(
    db: Annotated[AsyncSession, Depends(get_db)],
    current_user: CurrentUser,
):
    result = await db.execute(
        select(Order)
        .options(selectinload(Order.items).selectinload(OrderItem.product), selectinload(Order.customer))
        .order_by(Order.id.desc())
    )
    return result.scalars().all()

@router.post("/", response_model=OrderRead, status_code=status.HTTP_201_CREATED)
async def create_order(
    order_in: OrderCreate,
    db: Annotated[AsyncSession, Depends(get_db)],
    current_user: CurrentUser,
):
    # 1. Müşteri var mı kontrol et
    customer_result = await db.execute(select(Customer).where(Customer.id == order_in.customer_id))
    customer = customer_result.scalar_one_or_none()
    if not customer:
        raise HTTPException(status_code=404, detail="Customer not found")

    total_amount = 0.0
    order_items = []

    # 2. Ürünleri kontrol et, stokları düş ve toplam tutarı hesapla
    for item in order_in.items:
        product_result = await db.execute(select(Product).where(Product.id == item.product_id))
        product = product_result.scalar_one_or_none()
        
        if not product:
            raise HTTPException(status_code=404, detail=f"Product ID {item.product_id} not found")
        
        if product.stock_quantity < item.quantity:
            raise HTTPException(status_code=400, detail=f"Not enough stock for {product.name}")

        # Stok düşme işlemi
        product.stock_quantity -= item.quantity
        
        # Toplam tutar hesaplama
        total_amount += product.price * item.quantity

        # Sipariş detay nesnesi oluştur
        order_items.append(
            OrderItem(
                product_id=product.id,
                quantity=item.quantity,
                unit_price=product.price
            )
        )

    # 3. Siparişi veritabanına kaydet
    new_order = Order(
        customer_id=customer.id,
        total_amount=total_amount,
        items=order_items
    )
    
    db.add(new_order)
    await db.commit()
    
    # 4. Veritabanından yeni siparişi ilişkileriyle birlikte çek
    result = await db.execute(
        select(Order)
        .options(selectinload(Order.items).selectinload(OrderItem.product), selectinload(Order.customer))
        .where(Order.id == new_order.id)
    )
    return result.scalar_one()
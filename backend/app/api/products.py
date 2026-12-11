from typing import Annotated, List
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.exc import IntegrityError  # Hata yakalama için eklendi

from app.api.deps import CurrentUser
from app.database import get_db
from app.models.product import Product
from app.schemas.product import ProductCreate, ProductRead, ProductUpdate

router = APIRouter(prefix="/products", tags=["products"])

@router.get("/", response_model=List[ProductRead])
async def get_products(
    db: Annotated[AsyncSession, Depends(get_db)],
    current_user: CurrentUser,
):
    result = await db.execute(select(Product).order_by(Product.id.desc()))
    return result.scalars().all()

@router.post("/", response_model=ProductRead, status_code=status.HTTP_201_CREATED)
async def create_product(
    product_in: ProductCreate,
    db: Annotated[AsyncSession, Depends(get_db)],
    current_user: CurrentUser,
):
    existing = await db.execute(select(Product).where(Product.sku == product_in.sku))
    if existing.scalar_one_or_none():
        raise HTTPException(status_code=400, detail="SKU already exists")

    product = Product(**product_in.model_dump())
    db.add(product)
    await db.commit()
    await db.refresh(product)
    return product

@router.put("/{product_id}", response_model=ProductRead)
async def update_product(
    product_id: int,
    product_in: ProductUpdate,
    db: Annotated[AsyncSession, Depends(get_db)],
    current_user: CurrentUser,
):
    result = await db.execute(select(Product).where(Product.id == product_id))
    product = result.scalar_one_or_none()
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")

    # SKU değişecekse, yeni SKU'nun başkası tarafından kullanılmadığından emin olalım
    if product_in.sku != product.sku:
        existing = await db.execute(select(Product).where(Product.sku == product_in.sku))
        if existing.scalar_one_or_none():
            raise HTTPException(status_code=400, detail="SKU already exists")

    # Bilgileri güncelle
    for key, value in product_in.model_dump().items():
        setattr(product, key, value)

    await db.commit()
    await db.refresh(product)
    return product

@router.delete("/{product_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_product(
    product_id: int,
    db: Annotated[AsyncSession, Depends(get_db)],
    current_user: CurrentUser,
):
    result = await db.execute(select(Product).where(Product.id == product_id))
    product = result.scalar_one_or_none()
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    
    try:
        await db.delete(product)
        await db.commit()
    except IntegrityError:
        # Eğer ürün siparişlerde kullanıldıysa veritabanı buna izin vermez (Foreign Key hatası)
        await db.rollback()
        raise HTTPException(
            status_code=400, 
            detail="Bu ürün geçmiş siparişlerde kullanıldığı için silinemez!"
        )
    except Exception as e:
        await db.rollback()
        raise HTTPException(status_code=500, detail=str(e))
        
    return None
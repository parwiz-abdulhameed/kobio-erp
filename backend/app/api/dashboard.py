from fastapi import APIRouter, Depends
from sqlalchemy import select, func, extract
from sqlalchemy.ext.asyncio import AsyncSession
from typing import Annotated

from app.database import get_db
from app.api.deps import CurrentUser
from app.models.order import Order
from app.models.product import Product
from app.models.customer import Customer

router = APIRouter(prefix="/dashboard", tags=["dashboard"])

@router.get("/stats")
async def get_dashboard_stats(
    db: Annotated[AsyncSession, Depends(get_db)],
    current_user: CurrentUser
):
    # 1. Toplam Ciro
    revenue_res = await db.execute(select(func.sum(Order.total_amount)))
    total_revenue = revenue_res.scalar() or 0.0

    # 2. Toplam Sipariş Sayısı
    orders_res = await db.execute(select(func.count(Order.id)))
    total_orders = orders_res.scalar() or 0

    # 3. Stoktaki Toplam Ürün Adedi
    stock_res = await db.execute(select(func.sum(Product.stock_quantity)))
    total_stock = stock_res.scalar() or 0

    # 4. Toplam Müşteri Sayısı
    customers_res = await db.execute(select(func.count(Customer.id)))
    total_customers = customers_res.scalar() or 0

    # 5. Grafik için Aylık Ciro Dağılımı
    # Siparişleri aya göre gruplayıp, toplam tutarlarını alıyoruz
    monthly_revenue_query = (
        select(
            extract('month', Order.created_at).label('month'),
            func.sum(Order.total_amount).label('revenue')
        )
        .group_by('month')
        .order_by('month')
    )
    monthly_res = await db.execute(monthly_revenue_query)
    monthly_data = monthly_res.all()

    # Grafik için 12 aylık boş bir şablon oluşturuyoruz
    months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
    chart_data = [{"name": month, "revenue": 0} for month in months]

    # Veritabanından gelen gerçek verileri şablona yerleştiriyoruz
    for row in monthly_data:
        month_index = int(row.month) - 1  # Ay 1-12 arası gelir, indeks 0-11 olmalı
        if 0 <= month_index < 12:
            chart_data[month_index]["revenue"] = float(row.revenue)

    return {
        "total_revenue": total_revenue,
        "total_orders": total_orders,
        "total_stock": total_stock,
        "total_customers": total_customers,
        "chart_data": chart_data  # Grafik verisini de API'ye ekledik
    }
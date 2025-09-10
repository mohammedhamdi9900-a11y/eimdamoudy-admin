import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export async function GET() {
  const [ordersCount, sales, today, top] = await Promise.all([
    prisma.order.count(),
    prisma.order.aggregate({ _sum: { total: true } }),
    prisma.order.count({ where: { createdAt: { gte: new Date(new Date().toDateString()) } } }),
    prisma.orderItem.groupBy({ by: ['productId'], _sum: { qty: true }, orderBy: { _sum: { qty: 'desc' } }, take: 5 })
  ])
  return NextResponse.json({
    ordersCount,
    totalSales: sales._sum.total || 0,
    todayOrders: today,
    topProducts: top
  })
}

'use client'
import useSWR from 'swr'
import Link from 'next/link'
import { useEffect } from 'react'

const fetcher = (url: string) => {
  const token = localStorage.getItem('adm_token') || ''
  return fetch(url, { headers: { Authorization: `Bearer ${token}` } }).then(r => r.json())
}

export default function Dashboard() {
  useEffect(()=>{ if (!localStorage.getItem('adm_token')) location.href='/login' }, [])
  const { data } = useSWR('/api/stats', fetcher, { refreshInterval: 5000 })
  return (
    <div className="container py-10">
      <h1 className="text-2xl font-bold mb-6">لوحة التحكم</h1>
      <div className="grid md:grid-cols-3 gap-4">
        <div className="card p-4"><div className="text-sm text-gray-500">طلبات اليوم</div><div className="text-3xl font-extrabold">{data?.todayOrders ?? 0}</div></div>
        <div className="card p-4"><div className="text-sm text-gray-500">إجمالي الطلبات</div><div className="text-3xl font-extrabold">{data?.ordersCount ?? 0}</div></div>
        <div className="card p-4"><div className="text-sm text-gray-500">إجمالي المبيعات</div><div className="text-3xl font-extrabold">{data?.totalSales ?? 0} ج.م</div></div>
      </div>

      <div className="mt-6 flex gap-2">
        <Link className="btn" href="/products">المنتجات</Link>
        <Link className="btn" href="/orders">الطلبات</Link>
        <Link className="btn" href="/settings">الإعدادات</Link>
      </div>
    </div>
  )
}

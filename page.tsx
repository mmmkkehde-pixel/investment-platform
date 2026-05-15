'use client'

import { useState } from 'react'
import { ArrowUp, ArrowDown, DollarSign, TrendingUp, Users, Wallet } from 'lucide-react'

export default function Dashboard() {
  const [balance] = useState(15420.50)
  const [profit] = useState(1240.80)
  const [investors] = useState(47)
  const [activeInvestments] = useState(12)

  const stats = [
    {
      title: 'إجمالي الرصيد',
      value: `$${balance.toLocaleString()}`,
      icon: Wallet,
      change: '+12.5%',
      up: true
    },
    {
      title: 'الأرباح الشهرية',
      value: `$${profit.toLocaleString()}`,
      icon: DollarSign,
      change: '+8.2%',
      up: true
    },
    {
      title: 'عدد المستثمرين',
      value: investors,
      icon: Users,
      change: '+3',
      up: true
    },
    {
      title: 'الاستثمارات النشطة',
      value: activeInvestments,
      icon: TrendingUp,
      change: '-1',
      up: false
    }
  ]

  return (
    <div dir="rtl" className="min-h-screen bg-gray-950 text-white p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">لوحة التحكم</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <div key={index} className="bg-gray-900 rounded-xl p-6 border-gray-800">
                <div className="flex items-center justify-between mb-4">
                  <Icon className="w-8 h-8 text-blue-500" />
                  <div className={`flex items-center gap-1 text-sm ${stat.up? 'text-green-500' : 'text-red-500'}`}>
                    {stat.up? <ArrowUp size={16} /> : <ArrowDown size={16} />}
                    {stat.change}
                  </div>
                </div>
                <h3 className="text-gray-400 text-sm mb-1">{stat.title}</h3>
                <p className="text-2xl font-bold">{stat.value}</p>
              </div>
            )
          })}
        </div>

        <div className="bg-gray-900 rounded-xl p-6 border-gray-800">
          <h2 className="text-xl font-bold mb-4">آخر العمليات</h2>
          <div className="space-y-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="flex items-center justify-between py-3 border-b border-gray-800 last:border-0">
                <div>
                  <p className="font-medium">استثمار #{i}000</p>
                  <p className="text-sm text-gray-400">2025-10-0{i}</p>
                </div>
                <p className="text-green-500 font-medium">+$240.00</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
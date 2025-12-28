'use client'

import { useEffect, useState } from 'react'

interface ExchangeRate {
  rate: number
  change: number
  changePct: number
  timestampKST: string
  source: string
}

export default function ExchangeRateCard() {
  const [data, setData] = useState<ExchangeRate | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  const fetchRate = async () => {
    try {
      const response = await fetch('/api/usdkrw')
      if (!response.ok) throw new Error('Failed to fetch')
      const result = await response.json()
      setData(result)
      setError(false)
    } catch (err) {
      console.error('Error fetching exchange rate:', err)
      setError(true)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchRate()
    
    // Poll every 30 seconds
    const interval = setInterval(fetchRate, 30000)
    
    return () => clearInterval(interval)
  }, [])

  const formatTime = (isoString: string) => {
    const date = new Date(isoString)
    return date.toLocaleString('ko-KR', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      timeZone: 'Asia/Seoul',
    })
  }

  if (loading) {
    return (
      <div className="max-w-md mx-auto bg-white rounded-2xl shadow-lg p-8 animate-pulse">
        <div className="h-8 bg-neutral-200 rounded w-32 mb-6"></div>
        <div className="h-16 bg-neutral-200 rounded w-48 mb-4"></div>
        <div className="h-6 bg-neutral-200 rounded w-24 mb-6"></div>
        <div className="h-4 bg-neutral-200 rounded w-40"></div>
      </div>
    )
  }

  if (error || !data) {
    return (
      <div className="max-w-md mx-auto bg-white rounded-2xl shadow-lg p-8 text-center">
        <p className="text-neutral-600">환율 정보를 불러오는데 실패했습니다</p>
        <button
          onClick={fetchRate}
          className="mt-4 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
        >
          다시 시도
        </button>
      </div>
    )
  }

  const isPositive = data.change >= 0

  return (
    <div className="max-w-md mx-auto bg-white rounded-2xl shadow-lg p-8 border border-neutral-200">
      <div className="text-left mb-6">
        <h3 className="text-sm font-medium text-neutral-500 uppercase tracking-wide">
          USD/KRW
        </h3>
      </div>

      <div className="mb-6">
        <div className="text-5xl font-bold text-neutral-900 mb-2">
          ₩{data.rate.toLocaleString('ko-KR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </div>
        
        <div className="flex items-center space-x-2">
          <span
            className={`inline-flex items-center px-2.5 py-1 rounded-md text-sm font-medium ${
              isPositive
                ? 'bg-green-100 text-green-800'
                : 'bg-red-100 text-red-800'
            }`}
          >
            {isPositive ? '▲' : '▼'} {Math.abs(data.change).toFixed(2)} ({isPositive ? '+' : ''}{data.changePct}%)
          </span>
          <span className="text-xs text-neutral-500">전일 대비</span>
        </div>
      </div>

      <div className="pt-6 border-t border-neutral-200 space-y-2">
        <div className="flex justify-between items-center text-sm">
          <span className="text-neutral-600">기준시각 (KST)</span>
          <span className="font-medium text-neutral-900">
            {formatTime(data.timestampKST)}
          </span>
        </div>
        <div className="flex justify-between items-center text-sm">
          <span className="text-neutral-600">Source</span>
          <span className="font-medium text-neutral-900">{data.source}</span>
        </div>
      </div>

      <div className="mt-6 pt-6 border-t border-neutral-200">
        <p className="text-xs text-neutral-500 text-center">
          30초마다 자동 업데이트
        </p>
      </div>
    </div>
  )
}

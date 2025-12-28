'use client'

import { useEffect, useState } from 'react'
import ExchangeRateCard from './ExchangeRateCard'

export default function Hero() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <section
      id="hero"
      className="relative pt-24 md:pt-32 pb-16 md:pb-24 bg-gradient-to-b from-neutral-50 to-white"
    >
      <div className="container-custom">
        <div className="max-w-4xl mx-auto text-center">
          <h1
            className={`heading-1 mb-6 transition-all duration-700 ${
              mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            달러원, 진짜 환율은 따로 있습니다
          </h1>
          
          <p
            className={`body-text mb-4 transition-all duration-700 delay-100 ${
              mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            은행 앱에 나오는 환율과 실제 환전 가격이 다른 이유
          </p>
          
          <p
            className={`micro-text mb-12 transition-all duration-700 delay-200 ${
              mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            달러원은 시장 기준에 가까운 환율을 보여드립니다
          </p>

          <div
            className={`transition-all duration-700 delay-300 ${
              mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <ExchangeRateCard />
          </div>
        </div>
      </div>
    </section>
  )
}

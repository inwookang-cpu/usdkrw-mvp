'use client'

import { useState, useEffect } from 'react'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-sm shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="container-custom">
        <div className="flex items-center justify-between h-16 md:h-20">
          <div className="flex items-center">
            <a
              href="#hero"
              className="text-xl md:text-2xl font-bold text-neutral-900"
              aria-label="달러원 홈으로 이동"
            >
              달러원<span className="text-primary-600">.co.kr</span>
            </a>
          </div>
          
          <nav className="hidden md:flex items-center space-x-8">
            <a
              href="#about"
              className="text-sm font-medium text-neutral-700 hover:text-neutral-900 transition-colors"
            >
              소개
            </a>
            <a
              href="#difference"
              className="text-sm font-medium text-neutral-700 hover:text-neutral-900 transition-colors"
            >
              환율 비교
            </a>
            <a
              href="#cta"
              className="text-sm font-medium text-neutral-700 hover:text-neutral-900 transition-colors"
            >
              시작하기
            </a>
          </nav>
        </div>
      </div>
    </header>
  )
}

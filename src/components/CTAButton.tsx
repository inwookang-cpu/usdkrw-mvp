'use client'

// CTA 링크는 환경변수로 관리
const STABLEFX_URL = process.env.NEXT_PUBLIC_STABLEFX_URL || 'https://stablefx.example.com'

export default function CTAButton() {
  return (
    <a
      href={STABLEFX_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center px-8 py-4 bg-white text-primary-700 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200"
      aria-label="StableFX에서 환율 구조 확인하기"
    >
      StableFX에서 환율 구조 확인하기
      <svg
        className="w-5 h-5 ml-2"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M13 7l5 5m0 0l-5 5m5-5H6"
        />
      </svg>
    </a>
  )
}

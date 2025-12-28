import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '달러원 | 진짜 환율은 따로 있습니다',
  description: '은행 앱 환율과 실제 환전 가격이 다른 이유. 시장 기준에 가까운 달러-원 환율을 확인하세요.',
  keywords: ['달러원', '환율', 'USD/KRW', '환전', '외환', 'StableFX', '환율 비교'],
  authors: [{ name: 'StableFX' }],
  robots: 'index,follow',
  openGraph: {
    title: '달러원 | 진짜 환율은 따로 있습니다',
    description: '은행 앱 환율과 실제 환전 가격이 다른 이유. 시장 기준에 가까운 달러-원 환율을 확인하세요.',
    url: 'https://usdkrw.co.kr',
    siteName: '달러원',
    locale: 'ko_KR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: '달러원 | 진짜 환율은 따로 있습니다',
    description: '은행 앱 환율과 실제 환전 가격이 다른 이유. 시장 기준에 가까운 달러-원 환율을 확인하세요.',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ko">
      <body className="antialiased">{children}</body>
    </html>
  )
}

import { NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'

interface UsdKrwResponse {
  rate: number
  change: number
  changePct: number
  timestampKST: string
  source: string
}

export async function GET() {
  try {
    // Mock data - 추후 외부 FX API로 교체
    const now = new Date()
    
    // KST로 변환 (UTC+9)
    const kstTime = new Date(now.getTime() + (9 * 60 * 60 * 1000))
    
    // 약간의 랜덤성 추가 (실제 데이터처럼 보이도록)
    const baseRate = 1337.12
    const variance = (Math.random() - 0.5) * 2 // -1 ~ +1
    const rate = Number((baseRate + variance).toFixed(2))
    
    const baseChange = 5.34
    const changeVariance = (Math.random() - 0.5) * 0.5
    const change = Number((baseChange + changeVariance).toFixed(2))
    
    const changePct = Number(((change / (rate - change)) * 100).toFixed(2))
    
    const data: UsdKrwResponse = {
      rate,
      change,
      changePct,
      timestampKST: kstTime.toISOString(),
      source: 'Demo Feed',
    }
    
    return NextResponse.json(data, {
      headers: {
        'Cache-Control': 'public, s-maxage=30, stale-while-revalidate=59',
      },
    })
  } catch (error) {
    console.error('Error fetching USD/KRW rate:', error)
    return NextResponse.json(
      { error: 'Failed to fetch exchange rate' },
      { status: 500 }
    )
  }
}

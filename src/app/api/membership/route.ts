import { NextResponse } from 'next/server'

const tiers = [
  { tier: 'BRONZE', name: '브론즈', price: 3900, benefits: ['전용 뱃지', '채팅 색상', '멤버십 게시판 접근'] },
  { tier: 'SILVER', name: '실버', price: 7900, benefits: ['브론즈 혜택 포함', '전용 이모티콘', '월 포인트 200P'] },
  { tier: 'GOLD', name: '골드', price: 14900, benefits: ['실버 혜택 포함', '토요일 멤버십 방송', '월 포인트 500P', '특별 굿즈 할인'] },
  { tier: 'DIAMOND', name: '다이아', price: 29900, benefits: ['골드 혜택 포함', '1:1 상담', '월 포인트 1000P', '한정판 굿즈', '팬미팅 우선 참가'] },
]

export async function GET() {
  return NextResponse.json({ tiers })
}

import { NextResponse } from 'next/server'

const mockEvents = [
  { id: '1', title: '신년 팬아트 이벤트', description: '2024 새해를 맞이하여 팬아트를 모집합니다!', type: 'OTHER', startDate: '2024-01-01', endDate: '2024-01-31', isActive: true, createdAt: new Date().toISOString() },
  { id: '2', title: '구독자 1만 기념 추첨', description: '구독자 1만명 달성 기념 경품 추첨 이벤트', type: 'RAFFLE', startDate: '2024-01-10', endDate: '2024-01-20', isActive: true, createdAt: new Date().toISOString() },
  { id: '3', title: '방송 퀴즈 이벤트', description: '방송 중 퀴즈를 맞추면 포인트 증정!', type: 'QUIZ', startDate: '2024-01-15', endDate: '2024-02-15', isActive: true, createdAt: new Date().toISOString() },
]

export async function GET() {
  return NextResponse.json({ events: mockEvents })
}

import { NextResponse } from 'next/server'

const mockHistory = [
  { id: '1', userId: '1', amount: 10, type: 'EARN', description: '출석 체크', createdAt: new Date().toISOString() },
  { id: '2', userId: '1', amount: -50, type: 'SPEND', description: '닉네임 색상 변경', createdAt: new Date().toISOString() },
  { id: '3', userId: '1', amount: 100, type: 'EARN', description: '이벤트 참여 보상', createdAt: new Date().toISOString() },
]

export async function GET() {
  return NextResponse.json({ history: mockHistory, total: 1250 })
}

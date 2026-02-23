import { NextResponse } from 'next/server'

const mockPolls = [
  {
    id: '1',
    title: '다음 방송에서 어떤 게임을 하면 좋을까요?',
    options: [
      { id: 'a', text: '마인크래프트', votes: 234 },
      { id: 'b', text: '발로란트', votes: 189 },
      { id: 'c', text: '리그 오브 레전드', votes: 156 },
      { id: 'd', text: '스타듀밸리', votes: 98 },
    ],
    endDate: '2024-01-31',
    createdAt: new Date().toISOString(),
  },
]

export async function GET() {
  return NextResponse.json({ polls: mockPolls })
}

export async function POST(request: Request) {
  const body = await request.json()
  return NextResponse.json({ success: true, pollId: body.pollId, optionId: body.optionId })
}

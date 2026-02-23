import { NextResponse } from 'next/server'

const mockMusic = [
  { id: '1', title: '방송 오프닝 테마', artist: '방송국 OST', fileUrl: '', albumCover: null, category: 'OPENING', isMembershipOnly: false, playCount: 5432, createdAt: new Date().toISOString() },
  { id: '2', title: '잔잔한 BGM', artist: '방송국 OST', fileUrl: '', albumCover: null, category: 'BGM', isMembershipOnly: false, playCount: 3210, createdAt: new Date().toISOString() },
  { id: '3', title: '엔딩 멜로디', artist: '방송국 OST', fileUrl: '', albumCover: null, category: 'ENDING', isMembershipOnly: false, playCount: 2100, createdAt: new Date().toISOString() },
  { id: '4', title: '인기곡 1', artist: '팬 추천', fileUrl: '', albumCover: null, category: 'POPULAR', isMembershipOnly: false, playCount: 8900, createdAt: new Date().toISOString() },
  { id: '5', title: '멤버십 전용 OST', artist: '방송국 OST', fileUrl: '', albumCover: null, category: 'BGM', isMembershipOnly: true, playCount: 1200, createdAt: new Date().toISOString() },
]

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const category = searchParams.get('category')
  const music = category && category !== 'ALL' ? mockMusic.filter((m) => m.category === category) : mockMusic
  return NextResponse.json({ music, total: music.length })
}

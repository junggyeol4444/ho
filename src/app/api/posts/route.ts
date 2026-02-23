import { NextResponse } from 'next/server'

const mockPosts = [
  {
    id: '1',
    userId: '1',
    category: 'NOTICE',
    title: '방송 일정 변경 안내',
    content: '이번 주 방송 일정이 변경되었습니다.',
    images: [],
    views: 1523,
    likes: 89,
    isMembershipOnly: false,
    isPinned: true,
    createdAt: new Date('2024-01-15').toISOString(),
    updatedAt: new Date('2024-01-15').toISOString(),
    user: { id: '1', nickname: '관리자', membershipTier: 'GOLD' },
    _count: { comments: 12, likedBy: 89 },
  },
  {
    id: '2',
    userId: '2',
    category: 'FREE',
    title: '오늘 방송 너무 재밌었어요!',
    content: '오늘 마인크래프트 방송 진짜 웃겼습니다 ㅋㅋㅋ',
    images: [],
    views: 432,
    likes: 45,
    isMembershipOnly: false,
    isPinned: false,
    createdAt: new Date('2024-01-14').toISOString(),
    updatedAt: new Date('2024-01-14').toISOString(),
    user: { id: '2', nickname: '팬1234', membershipTier: 'SILVER' },
    _count: { comments: 8, likedBy: 45 },
  },
  {
    id: '3',
    userId: '3',
    category: 'FANART',
    title: '직접 그린 팬아트 올립니다',
    content: '처음 그려봤는데 봐주세요!',
    images: ['https://picsum.photos/400/300'],
    views: 876,
    likes: 134,
    isMembershipOnly: false,
    isPinned: false,
    createdAt: new Date('2024-01-13').toISOString(),
    updatedAt: new Date('2024-01-13').toISOString(),
    user: { id: '3', nickname: '아티스트팬', membershipTier: 'BRONZE' },
    _count: { comments: 23, likedBy: 134 },
  },
]

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const category = searchParams.get('category')
  const posts = category && category !== 'ALL' ? mockPosts.filter((p) => p.category === category) : mockPosts
  return NextResponse.json({ posts, total: posts.length })
}

export async function POST(request: Request) {
  const body = await request.json()
  const newPost = {
    id: Math.random().toString(36).slice(2),
    ...body,
    views: 0,
    likes: 0,
    isPinned: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    user: { id: '1', nickname: '유저', membershipTier: 'NONE' },
    _count: { comments: 0, likedBy: 0 },
  }
  return NextResponse.json(newPost, { status: 201 })
}

import { NextResponse } from 'next/server'

const mockGallery = [
  { id: '1', userId: '1', imageUrl: 'https://picsum.photos/400/400?random=1', description: '팬아트 1', tags: ['귀여운', '팬아트'], category: 'FANART', likes: 45, isMembershipOnly: false, createdAt: new Date().toISOString(), user: { nickname: '아티스트팬', membershipTier: 'GOLD' } },
  { id: '2', userId: '2', imageUrl: 'https://picsum.photos/400/400?random=2', description: '방송 캡처', tags: ['캡처', '웃긴'], category: 'CAPTURE', likes: 23, isMembershipOnly: false, createdAt: new Date().toISOString(), user: { nickname: '캡처왕', membershipTier: 'SILVER' } },
  { id: '3', userId: '3', imageUrl: 'https://picsum.photos/400/400?random=3', description: '밈', tags: ['밈', '웃긴'], category: 'MEME', likes: 89, isMembershipOnly: false, createdAt: new Date().toISOString(), user: { nickname: '밈마스터', membershipTier: 'BRONZE' } },
  { id: '4', userId: '4', imageUrl: 'https://picsum.photos/400/400?random=4', description: '멤버십 전용', tags: ['멤버십'], category: 'MEMBERSHIP', likes: 12, isMembershipOnly: true, createdAt: new Date().toISOString(), user: { nickname: '다이아팬', membershipTier: 'DIAMOND' } },
]

export async function GET() {
  return NextResponse.json({ gallery: mockGallery })
}

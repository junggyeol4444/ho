import { NextResponse } from 'next/server'

const mockProducts = [
  { id: '1', name: '방송국 후드티', description: '따뜻한 방송국 로고 후드티', price: 45000, images: ['https://picsum.photos/400/400?random=10'], category: 'CLOTHING', stock: 50, isActive: true, createdAt: new Date().toISOString() },
  { id: '2', name: '방송국 머그컵', description: '매일 아침 방송국과 함께', price: 15000, images: ['https://picsum.photos/400/400?random=11'], category: 'ACCESSORY', stock: 100, isActive: true, createdAt: new Date().toISOString() },
  { id: '3', name: '디지털 팬북', description: '방송국 1주년 기념 디지털 팬북', price: 5000, images: ['https://picsum.photos/400/400?random=12'], category: 'DIGITAL', stock: 999, isActive: true, createdAt: new Date().toISOString() },
  { id: '4', name: '한정판 포스터', description: '1000장 한정 사인 포스터', price: 25000, images: ['https://picsum.photos/400/400?random=13'], category: 'LIMITED', stock: 23, isActive: true, createdAt: new Date().toISOString() },
]

export async function GET() {
  return NextResponse.json({ products: mockProducts })
}

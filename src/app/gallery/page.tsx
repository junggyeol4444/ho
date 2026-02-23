'use client'
import { useState } from 'react'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Heart, Lock, Upload } from 'lucide-react'
import { Button } from '@/components/ui/Button'

const categories = ['ALL', 'FANART', 'CAPTURE', 'MEME', 'MEMBERSHIP']
const categoryLabels: Record<string, string> = { ALL: '전체', FANART: '팬아트', CAPTURE: '캡처', MEME: '짤', MEMBERSHIP: '멤버십' }

const mockGallery = [
  { id: '1', imageUrl: 'https://picsum.photos/400/400?random=1', description: '귀여운 팬아트', tags: ['귀여운'], category: 'FANART', likes: 45, isMembershipOnly: false, user: { nickname: '아티스트팬' }, createdAt: '2024-01-15' },
  { id: '2', imageUrl: 'https://picsum.photos/400/400?random=2', description: '웃긴 순간 캡처', tags: ['웃긴'], category: 'CAPTURE', likes: 23, isMembershipOnly: false, user: { nickname: '캡처왕' }, createdAt: '2024-01-14' },
  { id: '3', imageUrl: 'https://picsum.photos/400/400?random=3', description: '방송 밈', tags: ['밈'], category: 'MEME', likes: 89, isMembershipOnly: false, user: { nickname: '밈마스터' }, createdAt: '2024-01-13' },
  { id: '4', imageUrl: 'https://picsum.photos/400/400?random=4', description: '멤버십 전용', tags: ['멤버십'], category: 'MEMBERSHIP', likes: 12, isMembershipOnly: true, user: { nickname: '다이아팬' }, createdAt: '2024-01-12' },
  { id: '5', imageUrl: 'https://picsum.photos/400/400?random=5', description: '팬아트 2', tags: ['팬아트'], category: 'FANART', likes: 67, isMembershipOnly: false, user: { nickname: '그림쟁이' }, createdAt: '2024-01-11' },
  { id: '6', imageUrl: 'https://picsum.photos/400/400?random=6', description: '재미있는 짤', tags: ['짤'], category: 'MEME', likes: 156, isMembershipOnly: false, user: { nickname: '짤수집가' }, createdAt: '2024-01-10' },
]

export default function GalleryPage() {
  const [selected, setSelected] = useState('ALL')
  const filtered = selected === 'ALL' ? mockGallery : mockGallery.filter((g) => g.category === selected)

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">갤러리</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">팬들의 소중한 작품들을 감상하세요</p>
        </div>
        <Button size="sm"><Upload size={16} className="mr-2" />업로드</Button>
      </div>
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelected(cat)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
              selected === cat ? 'bg-purple-600 text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
            }`}
          >
            {categoryLabels[cat]}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
        {filtered.map((item) => (
          <Card key={item.id} hover className="overflow-hidden group">
            <div className="relative aspect-square">
              {item.isMembershipOnly ? (
                <div className="w-full h-full bg-gray-200 dark:bg-gray-700 flex flex-col items-center justify-center">
                  <Lock size={24} className="text-yellow-500 mb-2" />
                  <p className="text-xs text-gray-500">멤버십 전용</p>
                </div>
              ) : (
                <img src={item.imageUrl} alt={item.description} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
              )}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-2">
                <div className="flex items-center gap-1 text-white text-sm">
                  <Heart size={14} className="fill-current text-red-400" /> {item.likes}
                </div>
              </div>
            </div>
            <div className="p-2">
              <p className="text-xs text-gray-500 dark:text-gray-400">{item.user.nickname} · {item.createdAt}</p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}

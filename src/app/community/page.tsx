'use client'
import { useState } from 'react'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Eye, Heart, MessageCircle, Lock, PenSquare } from 'lucide-react'
import Link from 'next/link'

const categories = ['ALL', 'FREE', 'FANART', 'REVIEW', 'MEME', 'QUESTION', 'MEMBERSHIP']
const categoryLabels: Record<string, string> = {
  ALL: '전체', FREE: '자유', FANART: '팬아트', REVIEW: '방송후기', MEME: '짤', QUESTION: '질문', MEMBERSHIP: '멤버십'
}

const mockPosts = [
  { id: '1', category: 'FREE', title: '오늘 방송 너무 재밌었어요!', content: '오늘 마인크래프트 방송 진짜 웃겼습니다', views: 432, likes: 45, comments: 8, isMembershipOnly: false, isPinned: false, createdAt: '2024-01-15', user: { nickname: '팬1234', membershipTier: 'SILVER' } },
  { id: '2', category: 'FANART', title: '직접 그린 팬아트 올립니다', content: '처음 그려봤는데 봐주세요!', views: 876, likes: 134, comments: 23, isMembershipOnly: false, isPinned: false, createdAt: '2024-01-14', user: { nickname: '아티스트팬', membershipTier: 'GOLD' } },
  { id: '3', category: 'REVIEW', title: '어제 발로란트 방송 후기', content: '진짜 멋있었어요', views: 234, likes: 67, comments: 12, isMembershipOnly: false, isPinned: false, createdAt: '2024-01-13', user: { nickname: '방송매니아', membershipTier: 'BRONZE' } },
  { id: '4', category: 'MEMBERSHIP', title: '멤버십 전용 이야기', content: '골드 이상 멤버들만 볼 수 있어요', views: 89, likes: 23, comments: 5, isMembershipOnly: true, isPinned: false, createdAt: '2024-01-12', user: { nickname: '다이아팬', membershipTier: 'DIAMOND' } },
  { id: '5', category: 'MEME', title: '오늘 방송 짤 모음', content: '웃긴 순간들 모아봤어요', views: 567, likes: 89, comments: 34, isMembershipOnly: false, isPinned: false, createdAt: '2024-01-11', user: { nickname: '짤수집가', membershipTier: 'NONE' } },
  { id: '6', category: 'QUESTION', title: '다음 방송은 언제인가요?', content: '일정이 궁금해요', views: 123, likes: 12, comments: 7, isMembershipOnly: false, isPinned: false, createdAt: '2024-01-10', user: { nickname: '뉴팬', membershipTier: 'NONE' } },
]

export default function CommunityPage() {
  const [selected, setSelected] = useState('ALL')
  const filtered = selected === 'ALL' ? mockPosts : mockPosts.filter((p) => p.category === selected)

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">커뮤니티</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">팬들과 함께하는 소통 공간</p>
        </div>
        <Button size="sm">
          <PenSquare size={16} className="mr-2" /> 글쓰기
        </Button>
      </div>
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelected(cat)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
              selected === cat
                ? 'bg-purple-600 text-white'
                : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
            }`}
          >
            {categoryLabels[cat]}
          </button>
        ))}
      </div>
      <div className="space-y-3">
        {filtered.map((post) => (
          <Card key={post.id} hover className="p-4">
            <Link href={`/community/${post.id}`} className="block">
              <div className="flex items-start gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <Badge variant="primary">{categoryLabels[post.category]}</Badge>
                    {post.isMembershipOnly && <Lock size={14} className="text-yellow-500" />}
                    <h3 className="font-semibold text-gray-900 dark:text-white truncate">{post.title}</h3>
                  </div>
                  <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-1 mb-2">{post.content}</p>
                  <div className="flex items-center gap-4 text-xs text-gray-500 dark:text-gray-400">
                    <span className="font-medium text-gray-700 dark:text-gray-300">{post.user.nickname}</span>
                    <span>{post.createdAt}</span>
                    <span className="flex items-center gap-1"><Eye size={12} />{post.views}</span>
                    <span className="flex items-center gap-1"><Heart size={12} />{post.likes}</span>
                    <span className="flex items-center gap-1"><MessageCircle size={12} />{post.comments}</span>
                  </div>
                </div>
              </div>
            </Link>
          </Card>
        ))}
      </div>
    </div>
  )
}

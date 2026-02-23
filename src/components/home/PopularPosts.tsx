import Link from 'next/link'
import { Card, CardHeader, CardContent } from '@/components/ui/Card'
import { Heart, MessageCircle, Eye, ChevronRight } from 'lucide-react'

const mockPosts = [
  { id: '1', title: '오늘 방송 너무 재밌었어요!!', likes: 234, comments: 45, views: 1203, category: '자유' },
  { id: '2', title: '직접 그린 팬아트 공유합니다', likes: 189, comments: 32, views: 876, category: '팬아트' },
  { id: '3', title: '발로란트 방송 클립 모음', likes: 156, comments: 28, views: 654, category: '방송후기' },
  { id: '4', title: '마크 건축 도와주세요 ㅠㅠ', likes: 98, comments: 67, views: 432, category: '질문' },
]

export function PopularPosts() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <h2 className="font-bold text-gray-900 dark:text-white">인기 게시글</h2>
        <Link href="/community" className="text-sm text-purple-600 dark:text-purple-400 flex items-center gap-1 hover:underline">
          더보기 <ChevronRight size={14} />
        </Link>
      </CardHeader>
      <CardContent className="p-0">
        <ul className="divide-y divide-gray-100 dark:divide-gray-700">
          {mockPosts.map((post, i) => (
            <li key={post.id}>
              <Link href={`/community/${post.id}`} className="flex items-start gap-3 px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                <span className="text-lg font-bold text-purple-600 dark:text-purple-400 w-6 shrink-0">{i + 1}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{post.title}</p>
                  <div className="flex items-center gap-3 mt-1 text-xs text-gray-500 dark:text-gray-400">
                    <span className="bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 px-1.5 py-0.5 rounded">{post.category}</span>
                    <span className="flex items-center gap-1"><Heart size={10} /> {post.likes}</span>
                    <span className="flex items-center gap-1"><MessageCircle size={10} /> {post.comments}</span>
                    <span className="flex items-center gap-1"><Eye size={10} /> {post.views}</span>
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}

import { Badge } from '@/components/ui/Badge'
import { Card } from '@/components/ui/Card'
import { Pin, Eye, MessageCircle, Heart } from 'lucide-react'
import Link from 'next/link'

const mockNotices = [
  { id: '1', title: '방송 일정 변경 안내 (1월)', category: 'NOTICE', isPinned: true, views: 3241, likes: 89, comments: 23, createdAt: '2024-01-15', user: { nickname: '관리자' } },
  { id: '2', title: '신년 이벤트 참여 방법 안내', category: 'NOTICE', isPinned: true, views: 2100, likes: 67, comments: 15, createdAt: '2024-01-10', user: { nickname: '관리자' } },
  { id: '3', title: '굿즈샵 오픈 기념 이벤트', category: 'NOTICE', isPinned: false, views: 1543, likes: 45, comments: 10, createdAt: '2024-01-08', user: { nickname: '관리자' } },
  { id: '4', title: '멤버십 혜택 업데이트 내용', category: 'NOTICE', isPinned: false, views: 987, likes: 34, comments: 8, createdAt: '2024-01-05', user: { nickname: '관리자' } },
  { id: '5', title: '방송 장비 업그레이드 완료!', category: 'NOTICE', isPinned: false, views: 765, likes: 56, comments: 12, createdAt: '2024-01-03', user: { nickname: '관리자' } },
]

export default function NoticePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">공지사항</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">방송국의 중요한 소식을 전달합니다</p>
      </div>
      <div className="space-y-3">
        {mockNotices.map((notice) => (
          <Card key={notice.id} hover className="p-4">
            <Link href={`/notice/${notice.id}`} className="block">
              <div className="flex items-start gap-3">
                {notice.isPinned && <Pin size={16} className="text-red-500 mt-1 shrink-0" />}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    {notice.isPinned && <Badge variant="danger">공지</Badge>}
                    <h3 className="font-semibold text-gray-900 dark:text-white">{notice.title}</h3>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-gray-500 dark:text-gray-400">
                    <span>{notice.user.nickname}</span>
                    <span>{notice.createdAt}</span>
                    <span className="flex items-center gap-1"><Eye size={12} />{notice.views}</span>
                    <span className="flex items-center gap-1"><Heart size={12} />{notice.likes}</span>
                    <span className="flex items-center gap-1"><MessageCircle size={12} />{notice.comments}</span>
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

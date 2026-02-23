import Link from 'next/link'
import { Card, CardHeader, CardContent } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { ChevronRight } from 'lucide-react'

const mockNotices = [
  { id: '1', title: '방송 일정 변경 안내 (1월)', isPinned: true, createdAt: '2024-01-15' },
  { id: '2', title: '신년 이벤트 공지', isPinned: true, createdAt: '2024-01-10' },
  { id: '3', title: '굿즈샵 오픈 안내', isPinned: false, createdAt: '2024-01-08' },
  { id: '4', title: '멤버십 혜택 업데이트', isPinned: false, createdAt: '2024-01-05' },
]

export function NoticePreview() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <h2 className="font-bold text-gray-900 dark:text-white">공지사항</h2>
        <Link href="/notice" className="text-sm text-purple-600 dark:text-purple-400 flex items-center gap-1 hover:underline">
          더보기 <ChevronRight size={14} />
        </Link>
      </CardHeader>
      <CardContent className="p-0">
        <ul className="divide-y divide-gray-100 dark:divide-gray-700">
          {mockNotices.map((notice) => (
            <li key={notice.id}>
              <Link href={`/notice/${notice.id}`} className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                {notice.isPinned && <Badge variant="danger" className="shrink-0">공지</Badge>}
                <span className="flex-1 text-sm text-gray-700 dark:text-gray-300 truncate">{notice.title}</span>
                <span className="text-xs text-gray-400 shrink-0">{notice.createdAt}</span>
              </Link>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}

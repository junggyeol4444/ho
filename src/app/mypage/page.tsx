'use client'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { MembershipBadge } from '@/components/common/MembershipBadge'
import { PointDisplay } from '@/components/common/PointDisplay'
import { User, Bell, Settings, LogOut, ChevronRight, Calendar } from 'lucide-react'

const mockUser = {
  nickname: '데모유저',
  email: 'demo@example.com',
  membershipTier: 'GOLD' as const,
  points: 1250,
  badges: ['🌟', '🎮', '🏆'],
  createdAt: '2023-06-15',
}

const mockNotifications = [
  { id: '1', message: '새 공지사항이 등록되었습니다.', isRead: false, createdAt: '2024-01-15' },
  { id: '2', message: '출석 체크 완료! 10P를 획득했습니다.', isRead: false, createdAt: '2024-01-15' },
  { id: '3', message: '신년 이벤트에 참여해보세요!', isRead: true, createdAt: '2024-01-14' },
]

export default function MyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-8 space-y-6">
      <Card className="p-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center">
            <User size={28} className="text-purple-600 dark:text-purple-400" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">{mockUser.nickname}</h2>
              <MembershipBadge tier={mockUser.membershipTier} size="sm" />
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400">{mockUser.email}</p>
            <div className="flex items-center gap-3 mt-2">
              <PointDisplay points={mockUser.points} size="sm" />
              <div className="flex gap-1">
                {mockUser.badges.map((badge, i) => (
                  <span key={i} className="text-lg">{badge}</span>
                ))}
              </div>
            </div>
          </div>
          <Button size="sm" variant="outline"><Settings size={14} className="mr-1" />설정</Button>
        </div>
      </Card>

      <div className="grid grid-cols-2 gap-4">
        <Card className="p-4 text-center">
          <Calendar size={24} className="mx-auto mb-2 text-purple-600" />
          <p className="font-bold text-gray-900 dark:text-white">가입일</p>
          <p className="text-sm text-gray-500">{mockUser.createdAt}</p>
        </Card>
        <Card className="p-4 text-center">
          <Bell size={24} className="mx-auto mb-2 text-purple-600" />
          <p className="font-bold text-gray-900 dark:text-white">알림</p>
          <p className="text-sm text-gray-500">{mockNotifications.filter((n) => !n.isRead).length}개 미읽음</p>
        </Card>
      </div>

      <Card>
        <div className="p-4 border-b border-gray-100 dark:border-gray-700">
          <h3 className="font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <Bell size={18} className="text-purple-600" /> 최근 알림
          </h3>
        </div>
        <ul className="divide-y divide-gray-100 dark:divide-gray-700">
          {mockNotifications.map((notif) => (
            <li key={notif.id} className={`flex items-center gap-3 px-4 py-3 ${!notif.isRead ? 'bg-purple-50 dark:bg-purple-900/10' : ''}`}>
              {!notif.isRead && <div className="w-2 h-2 bg-purple-500 rounded-full shrink-0" />}
              <p className="flex-1 text-sm text-gray-700 dark:text-gray-300">{notif.message}</p>
              <span className="text-xs text-gray-400 shrink-0">{notif.createdAt}</span>
            </li>
          ))}
        </ul>
      </Card>

      <div className="space-y-2">
        {[
          ['내 게시글', '/community'],
          ['포인트 내역', '/point-shop'],
          ['주문 내역', '/shop'],
          ['멤버십 관리', '/membership'],
        ].map(([label, href]) => (
          <Card key={label} hover className="p-4">
            <a href={href} className="flex items-center justify-between">
              <span className="text-gray-700 dark:text-gray-300">{label}</span>
              <ChevronRight size={18} className="text-gray-400" />
            </a>
          </Card>
        ))}
        <Card hover className="p-4 border-red-100 dark:border-red-900/30">
          <button className="flex items-center gap-2 text-red-500 w-full">
            <LogOut size={18} />
            <span>로그아웃</span>
          </button>
        </Card>
      </div>
    </div>
  )
}

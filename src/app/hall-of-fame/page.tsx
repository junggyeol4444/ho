import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Trophy, Medal, Crown, Star } from 'lucide-react'
import { MembershipBadge } from '@/components/common/MembershipBadge'
import { MembershipTier } from '@/types'

const mockTopFans = [
  { rank: 1, nickname: '최고의팬', tier: 'DIAMOND' as MembershipTier, points: 98500, badge: '🏆', months: 24 },
  { rank: 2, nickname: '다이아팬123', tier: 'DIAMOND' as MembershipTier, points: 87300, badge: '🥈', months: 20 },
  { rank: 3, nickname: '골드팬마스터', tier: 'GOLD' as MembershipTier, points: 76200, badge: '🥉', months: 18 },
  { rank: 4, nickname: '실버팬왕', tier: 'SILVER' as MembershipTier, points: 65100, badge: '', months: 15 },
  { rank: 5, nickname: '브론즈팬', tier: 'BRONZE' as MembershipTier, points: 54000, badge: '', months: 12 },
  { rank: 6, nickname: '열정팬', tier: 'GOLD' as MembershipTier, points: 43200, badge: '', months: 10 },
  { rank: 7, nickname: '방송매니아', tier: 'SILVER' as MembershipTier, points: 32100, badge: '', months: 8 },
  { rank: 8, nickname: '팬클럽회원', tier: 'BRONZE' as MembershipTier, points: 21000, badge: '', months: 6 },
]

export default function HallOfFamePage() {
  const top3 = mockTopFans.slice(0, 3)
  const rest = mockTopFans.slice(3)

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">명예의 전당</h1>
        <p className="text-gray-500 dark:text-gray-400">최고의 팬들을 소개합니다</p>
      </div>
      <div className="flex justify-center items-end gap-4 mb-8">
        {[top3[1], top3[0], top3[2]].map((fan, i) => {
          const heights = ['h-28', 'h-36', 'h-24']
          const colors = ['bg-gray-200 dark:bg-gray-700', 'bg-yellow-100 dark:bg-yellow-900/30', 'bg-amber-100 dark:bg-amber-900/30']
          const icons = [Medal, Crown, Trophy]
          const Icon = icons[i]
          return (
            <div key={fan.rank} className={`flex flex-col items-center flex-1 ${colors[i]} rounded-t-xl ${heights[i]} pt-4`}>
              <Icon size={24} className={['text-gray-500', 'text-yellow-500', 'text-amber-600'][i]} />
              <p className="font-bold text-sm mt-1 text-gray-900 dark:text-white">{fan.nickname}</p>
              <p className="text-xs text-gray-500">{fan.rank}위</p>
            </div>
          )
        })}
      </div>
      <div className="space-y-3">
        {rest.map((fan) => (
          <Card key={fan.rank} className="p-4 flex items-center gap-4">
            <span className="text-lg font-bold text-gray-400 w-8 text-center">{fan.rank}</span>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-gray-900 dark:text-white">{fan.nickname}</span>
                <MembershipBadge tier={fan.tier} size="sm" />
              </div>
              <p className="text-xs text-gray-500">{fan.months}개월 멤버십 · {fan.points.toLocaleString()}P</p>
            </div>
            <Star size={16} className="text-yellow-500" />
          </Card>
        ))}
      </div>
    </div>
  )
}

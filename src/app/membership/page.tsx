import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Check, Crown } from 'lucide-react'

const tiers = [
  { tier: 'BRONZE', name: '브론즈', price: 3900, color: '#cd7f32', bgColor: 'bg-amber-50 dark:bg-amber-900/10', borderColor: 'border-amber-200 dark:border-amber-800', benefits: ['전용 뱃지 제공', '채팅 색상 변경', '멤버십 게시판 접근'] },
  { tier: 'SILVER', name: '실버', price: 7900, color: '#c0c0c0', bgColor: 'bg-gray-50 dark:bg-gray-800/50', borderColor: 'border-gray-200 dark:border-gray-700', benefits: ['브론즈 혜택 포함', '전용 이모티콘 5개', '월 포인트 200P'] },
  { tier: 'GOLD', name: '골드', price: 14900, color: '#ffd700', bgColor: 'bg-yellow-50 dark:bg-yellow-900/10', borderColor: 'border-yellow-200 dark:border-yellow-800', benefits: ['실버 혜택 포함', '토요일 멤버십 방송', '월 포인트 500P', '굿즈샵 10% 할인'] },
  { tier: 'DIAMOND', name: '다이아', price: 29900, color: '#b9f2ff', bgColor: 'bg-cyan-50 dark:bg-cyan-900/10', borderColor: 'border-cyan-200 dark:border-cyan-800', benefits: ['골드 혜택 포함', '1:1 상담 채널', '월 포인트 1000P', '한정판 굿즈 우선 구매', '팬미팅 우선 참가'] },
]

export default function MembershipPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">멤버십</h1>
        <p className="text-gray-500 dark:text-gray-400">특별한 혜택을 누려보세요</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {tiers.map((tier) => (
          <Card key={tier.tier} className={`p-5 ${tier.bgColor} ${tier.borderColor} border-2 relative`}>
            {tier.tier === 'GOLD' && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-yellow-500 text-white text-xs px-3 py-1 rounded-full font-medium">인기</div>
            )}
            <div className="text-center mb-4">
              <Crown size={32} className="mx-auto mb-2" style={{ color: tier.color }} />
              <h3 className="font-bold text-xl text-gray-900 dark:text-white">{tier.name}</h3>
              <p className="text-2xl font-bold mt-2" style={{ color: tier.color }}>{tier.price.toLocaleString()}원<span className="text-sm font-normal text-gray-500">/월</span></p>
            </div>
            <ul className="space-y-2 mb-5">
              {tier.benefits.map((benefit) => (
                <li key={benefit} className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                  <Check size={14} style={{ color: tier.color }} className="shrink-0" />
                  {benefit}
                </li>
              ))}
            </ul>
            <Button className="w-full" variant={tier.tier === 'GOLD' ? 'primary' : 'outline'}>구독하기</Button>
          </Card>
        ))}
      </div>
    </div>
  )
}

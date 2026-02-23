'use client'
import { useState } from 'react'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Coins, ShoppingBag, Palette, Award, Frame, Ticket, Gamepad2 } from 'lucide-react'
import { useToast } from '@/components/ui/Toast'

const mockShopItems = [
  { id: '1', name: '닉네임 색상 변경권', description: '원하는 색상으로 닉네임을 꾸며보세요', price: 500, category: 'NICKNAME_COLOR', icon: Palette },
  { id: '2', name: '별 뱃지', description: '프로필에 별 뱃지를 달아보세요', price: 300, category: 'BADGE', icon: Award },
  { id: '3', name: '하트 프로필 프레임', description: '귀여운 하트 프레임으로 꾸미기', price: 800, category: 'PROFILE_FRAME', icon: Frame },
  { id: '4', name: '10% 할인 쿠폰', description: '굿즈샵 10% 할인 쿠폰', price: 1000, category: 'COUPON', icon: Ticket },
  { id: '5', name: '룰렛 추가 플레이권', description: '룰렛을 한 번 더 돌려보세요', price: 200, category: 'GAME_PLAY', icon: Gamepad2 },
  { id: '6', name: '황금 뱃지', description: '희귀한 황금 뱃지!', price: 2000, category: 'BADGE', icon: Award },
]

export default function PointShopPage() {
  const [myPoints] = useState(1250)
  const { showToast } = useToast()

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">포인트샵</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">포인트로 다양한 아이템을 구매하세요</p>
        </div>
        <div className="flex items-center gap-2 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 px-4 py-2 rounded-xl">
          <Coins size={20} className="text-yellow-500" />
          <span className="font-bold text-yellow-700 dark:text-yellow-400">{myPoints.toLocaleString()}P</span>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {mockShopItems.map((item) => {
          const Icon = item.icon
          const canAfford = myPoints >= item.price
          return (
            <Card key={item.id} className="p-4">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
                  <Icon size={20} className="text-purple-600 dark:text-purple-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">{item.name}</h3>
                  <Badge variant="primary" className="text-xs">{item.category}</Badge>
                </div>
              </div>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">{item.description}</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1 font-bold text-yellow-600 dark:text-yellow-400">
                  <Coins size={16} />{item.price.toLocaleString()}P
                </div>
                <Button
                  size="sm"
                  variant={canAfford ? 'primary' : 'outline'}
                  disabled={!canAfford}
                  onClick={() => showToast(`${item.name}을 구매했습니다!`, 'success')}
                >
                  <ShoppingBag size={14} className="mr-1" />
                  {canAfford ? '구매' : '포인트 부족'}
                </Button>
              </div>
            </Card>
          )
        })}
      </div>
    </div>
  )
}

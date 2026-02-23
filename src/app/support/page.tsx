import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Heart, Gift, Coffee, Star } from 'lucide-react'

const supportTiers = [
  { icon: Coffee, label: '커피 한 잔', amount: 3000, description: '작은 응원을 보내주세요', color: 'text-amber-600' },
  { icon: Heart, label: '팬 후원', amount: 10000, description: '따뜻한 마음을 전해주세요', color: 'text-red-500' },
  { icon: Gift, label: '특별 후원', amount: 30000, description: '특별한 감사의 마음을', color: 'text-purple-600' },
  { icon: Star, label: '슈퍼 후원', amount: 100000, description: '최고의 응원을 보내주세요', color: 'text-yellow-500' },
]

export default function SupportPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">후원하기</h1>
        <p className="text-gray-500 dark:text-gray-400">여러분의 응원이 방송을 만들어갑니다</p>
      </div>
      <div className="grid grid-cols-2 gap-4 mb-8">
        {supportTiers.map(({ icon: Icon, label, amount, description, color }) => (
          <Card key={label} hover className="p-5 text-center">
            <Icon size={32} className={`mx-auto mb-3 ${color}`} />
            <h3 className="font-bold text-gray-900 dark:text-white mb-1">{label}</h3>
            <p className="text-2xl font-bold text-purple-600 dark:text-purple-400 mb-2">{amount.toLocaleString()}원</p>
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-4">{description}</p>
            <Button size="sm" className="w-full">후원하기</Button>
          </Card>
        ))}
      </div>
      <Card className="p-5">
        <h3 className="font-bold text-gray-900 dark:text-white mb-3">직접 금액 입력</h3>
        <div className="flex gap-3">
          <input
            type="number"
            placeholder="금액을 입력하세요"
            className="flex-1 px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
          <Button>후원</Button>
        </div>
      </Card>
    </div>
  )
}

import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Crown, Check } from 'lucide-react'
import { MembershipTier } from '@/types'
import { getMembershipColor, getMembershipLabel } from '@/lib/utils'

interface TierCardProps {
  tier: MembershipTier
  price: number
  benefits: string[]
  isPopular?: boolean
}

export function TierCard({ tier, price, benefits, isPopular }: TierCardProps) {
  const color = getMembershipColor(tier)
  const label = getMembershipLabel(tier)

  return (
    <Card className="p-5 relative" style={{ borderColor: isPopular ? color : undefined, borderWidth: isPopular ? 2 : 1 }}>
      {isPopular && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 text-white text-xs px-3 py-1 rounded-full font-medium" style={{ backgroundColor: color }}>
          인기
        </div>
      )}
      <div className="text-center mb-4">
        <Crown size={32} className="mx-auto mb-2" style={{ color }} />
        <h3 className="font-bold text-xl text-gray-900 dark:text-white">{label}</h3>
        <p className="text-2xl font-bold mt-2" style={{ color }}>{price.toLocaleString()}원<span className="text-sm font-normal text-gray-500">/월</span></p>
      </div>
      <ul className="space-y-2 mb-5">
        {benefits.map((benefit) => (
          <li key={benefit} className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
            <Check size={14} style={{ color }} className="shrink-0" />
            {benefit}
          </li>
        ))}
      </ul>
      <Button className="w-full" style={isPopular ? { backgroundColor: color } : undefined} variant={isPopular ? 'primary' : 'outline'}>
        구독하기
      </Button>
    </Card>
  )
}

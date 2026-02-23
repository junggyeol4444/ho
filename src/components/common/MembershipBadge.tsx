import { getMembershipColor, getMembershipLabel } from '@/lib/utils'
import { MembershipTier } from '@/types'

interface MembershipBadgeProps {
  tier: MembershipTier
  size?: 'sm' | 'md'
}

export function MembershipBadge({ tier, size = 'md' }: MembershipBadgeProps) {
  if (tier === 'NONE') return null
  const color = getMembershipColor(tier)
  const label = getMembershipLabel(tier)
  return (
    <span
      className={`inline-flex items-center rounded-full font-bold ${size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-3 py-1 text-sm'}`}
      style={{ backgroundColor: `${color}20`, color, border: `1px solid ${color}` }}
    >
      {label}
    </span>
  )
}

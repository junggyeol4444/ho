import { Check } from 'lucide-react'

interface BenefitListProps {
  benefits: string[]
  color?: string
}

export function BenefitList({ benefits, color = '#9333ea' }: BenefitListProps) {
  return (
    <ul className="space-y-2">
      {benefits.map((benefit) => (
        <li key={benefit} className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
          <Check size={14} style={{ color }} className="shrink-0" />
          {benefit}
        </li>
      ))}
    </ul>
  )
}

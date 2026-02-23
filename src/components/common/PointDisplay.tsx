'use client'
import { Coins } from 'lucide-react'
import { formatPoints } from '@/lib/utils'

interface PointDisplayProps {
  points: number
  size?: 'sm' | 'md'
}

export function PointDisplay({ points, size = 'md' }: PointDisplayProps) {
  return (
    <div className={`flex items-center gap-1 text-yellow-600 dark:text-yellow-400 font-medium ${size === 'sm' ? 'text-sm' : ''}`}>
      <Coins size={size === 'sm' ? 14 : 18} />
      <span>{formatPoints(points)}</span>
    </div>
  )
}

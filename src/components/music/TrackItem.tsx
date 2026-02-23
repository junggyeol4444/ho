'use client'
import { Play, Lock, Headphones, Music2 } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Music } from '@/types'

interface TrackItemProps {
  track: Music
  index: number
  isPlaying?: boolean
  isCurrent?: boolean
  onPlay: (track: Music) => void
}

const categoryLabels: Record<string, string> = { OPENING: '오프닝', ENDING: '엔딩', BGM: 'BGM', POPULAR: '인기곡' }

export function TrackItem({ track, index, isPlaying, isCurrent, onPlay }: TrackItemProps) {
  return (
    <div className={`flex items-center gap-4 p-3 rounded-lg transition-colors ${isCurrent ? 'bg-purple-50 dark:bg-purple-900/20' : 'hover:bg-gray-50 dark:hover:bg-gray-800/50'}`}>
      <div className="w-8 h-8 flex items-center justify-center text-sm font-bold text-gray-400">
        {isCurrent ? <Music2 size={16} className="text-purple-600 animate-pulse" /> : index + 1}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <p className={`font-medium text-sm truncate ${isCurrent ? 'text-purple-600 dark:text-purple-400' : 'text-gray-900 dark:text-white'}`}>{track.title}</p>
          {track.isMembershipOnly && <Lock size={12} className="text-yellow-500 shrink-0" />}
        </div>
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <span>{track.artist}</span>
          <Badge variant="primary">{categoryLabels[track.category] || track.category}</Badge>
          <span className="flex items-center gap-1"><Headphones size={10} />{track.playCount.toLocaleString()}</span>
        </div>
      </div>
      <Button size="sm" variant={isCurrent ? 'primary' : 'ghost'} onClick={() => onPlay(track)}>
        <Play size={14} />
      </Button>
    </div>
  )
}

'use client'
import { useState } from 'react'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Radio, Users, Heart } from 'lucide-react'

export function LiveStream() {
  const [isLive] = useState(true)
  const [viewers] = useState(2847)
  const [liked, setLiked] = useState(false)

  return (
    <Card className="overflow-hidden">
      <div className="relative bg-gray-900 aspect-video flex items-center justify-center">
        <div className="text-center text-white">
          <Radio size={48} className="mx-auto mb-3 text-purple-400 animate-pulse" />
          <p className="text-lg font-medium">방송 중</p>
          <p className="text-sm text-gray-400">실제 방송 연동 시 여기에 표시됩니다</p>
        </div>
        {isLive && (
          <div className="absolute top-3 left-3 flex items-center gap-2">
            <Badge variant="danger" className="animate-pulse">🔴 LIVE</Badge>
            <Badge variant="default" className="bg-black/50 text-white border-0">
              <Users size={12} className="mr-1" />{viewers.toLocaleString()}명 시청중
            </Badge>
          </div>
        )}
      </div>
      <div className="p-4 flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-gray-900 dark:text-white">발로란트 랭크 도전기 🎮</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">오늘의 방송</p>
        </div>
        <button
          onClick={() => setLiked(!liked)}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm transition-colors ${
            liked ? 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400' : 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400'
          }`}
        >
          <Heart size={16} className={liked ? 'fill-current' : ''} />
          좋아요
        </button>
      </div>
    </Card>
  )
}

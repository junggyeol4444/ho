'use client'
import { useState } from 'react'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Music2, Play, Lock, Headphones } from 'lucide-react'
import { useMusicStore } from '@/store/useMusicStore'
import { Music } from '@/types'
import { useToast } from '@/components/ui/Toast'

const categories = ['ALL', 'OPENING', 'ENDING', 'BGM', 'POPULAR']
const categoryLabels: Record<string, string> = { ALL: '전체', OPENING: '오프닝', ENDING: '엔딩', BGM: 'BGM', POPULAR: '인기곡' }

const mockMusic: Music[] = [
  { id: '1', title: '방송 오프닝 테마', artist: '방송국 OST', fileUrl: '', albumCover: undefined, category: 'OPENING', isMembershipOnly: false, playCount: 5432, createdAt: new Date() },
  { id: '2', title: '잔잔한 BGM 1', artist: '방송국 OST', fileUrl: '', albumCover: undefined, category: 'BGM', isMembershipOnly: false, playCount: 3210, createdAt: new Date() },
  { id: '3', title: '엔딩 멜로디', artist: '방송국 OST', fileUrl: '', albumCover: undefined, category: 'ENDING', isMembershipOnly: false, playCount: 2100, createdAt: new Date() },
  { id: '4', title: '인기곡 - 봄날', artist: '팬 추천', fileUrl: '', albumCover: undefined, category: 'POPULAR', isMembershipOnly: false, playCount: 8900, createdAt: new Date() },
  { id: '5', title: '멤버십 전용 BGM', artist: '방송국 OST', fileUrl: '', albumCover: undefined, category: 'BGM', isMembershipOnly: true, playCount: 1200, createdAt: new Date() },
  { id: '6', title: '게임 BGM 1', artist: '방송국 OST', fileUrl: '', albumCover: undefined, category: 'BGM', isMembershipOnly: false, playCount: 2800, createdAt: new Date() },
  { id: '7', title: '인기곡 - 여름날', artist: '팬 추천', fileUrl: '', albumCover: undefined, category: 'POPULAR', isMembershipOnly: false, playCount: 6700, createdAt: new Date() },
]

export default function MusicPage() {
  const [selected, setSelected] = useState('ALL')
  const { setTrack, setPlaylist, currentTrack } = useMusicStore()
  const { showToast } = useToast()
  const filtered = selected === 'ALL' ? mockMusic : mockMusic.filter((m) => m.category === selected)

  const handlePlay = (track: Music) => {
    if (track.isMembershipOnly) {
      showToast('멤버십 회원 전용 곡입니다', 'error')
      return
    }
    setPlaylist(filtered.filter((m) => !m.isMembershipOnly))
    setTrack(track)
    showToast(`${track.title} 재생 중`, 'success')
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">음악</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">방송에서 사용되는 음악들을 들어보세요</p>
      </div>
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelected(cat)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
              selected === cat ? 'bg-purple-600 text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
            }`}
          >
            {categoryLabels[cat]}
          </button>
        ))}
      </div>
      <div className="space-y-2">
        {filtered.map((track, i) => (
          <Card
            key={track.id}
            className={`p-3 flex items-center gap-4 ${currentTrack?.id === track.id ? 'ring-2 ring-purple-500 bg-purple-50 dark:bg-purple-900/20' : ''}`}
          >
            <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center shrink-0 text-purple-600 font-bold text-sm">
              {currentTrack?.id === track.id ? <Music2 size={18} className="animate-pulse" /> : i + 1}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <h3 className="font-medium text-gray-900 dark:text-white truncate">{track.title}</h3>
                {track.isMembershipOnly && <Lock size={14} className="text-yellow-500 shrink-0" />}
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                <span>{track.artist}</span>
                <span>·</span>
                <Badge variant="primary">{categoryLabels[track.category]}</Badge>
                <span className="flex items-center gap-1"><Headphones size={10} />{track.playCount.toLocaleString()}</span>
              </div>
            </div>
            <Button
              size="sm"
              variant={currentTrack?.id === track.id ? 'primary' : 'ghost'}
              onClick={() => handlePlay(track)}
            >
              <Play size={16} />
            </Button>
          </Card>
        ))}
      </div>
    </div>
  )
}

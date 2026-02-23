import { Card } from '@/components/ui/Card'
import { Play, Eye, Clock } from 'lucide-react'

const mockVideos = [
  { id: '1', title: '마인크래프트 신규 업데이트 탐험!', thumbnail: 'https://picsum.photos/320/180?random=1', views: '12.3만', duration: '3:24:15', date: '2024-01-15' },
  { id: '2', title: '발로란트 랭크 도전기 - 챌린저를 향해', thumbnail: 'https://picsum.photos/320/180?random=2', views: '8.7만', duration: '2:45:30', date: '2024-01-14' },
  { id: '3', title: '팬들과 함께하는 수다방송 EP.23', thumbnail: 'https://picsum.photos/320/180?random=3', views: '5.2만', duration: '1:30:00', date: '2024-01-13' },
  { id: '4', title: '스타듀밸리 농장 완성 도전!', thumbnail: 'https://picsum.photos/320/180?random=4', views: '9.1만', duration: '4:10:20', date: '2024-01-12' },
]

export function LatestVideos() {
  return (
    <section>
      <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">최신 영상</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {mockVideos.map((video) => (
          <Card key={video.id} hover className="overflow-hidden group">
            <div className="relative aspect-video bg-gray-200 dark:bg-gray-700">
              <img src={video.thumbnail} alt={video.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <div className="w-14 h-14 bg-white/90 rounded-full flex items-center justify-center">
                  <Play size={24} className="text-gray-900 ml-1" />
                </div>
              </div>
              <span className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-1.5 py-0.5 rounded flex items-center gap-1">
                <Clock size={10} /> {video.duration}
              </span>
            </div>
            <div className="p-3">
              <h3 className="font-medium text-sm text-gray-900 dark:text-white line-clamp-2 mb-1">{video.title}</h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1">
                <Eye size={12} /> {video.views} · {video.date}
              </p>
            </div>
          </Card>
        ))}
      </div>
    </section>
  )
}

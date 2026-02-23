import { LiveStream } from '@/components/home/LiveStream'
import { LatestVideos } from '@/components/home/LatestVideos'
import { NoticePreview } from '@/components/home/NoticePreview'
import { PopularPosts } from '@/components/home/PopularPosts'
import { Sidebar } from '@/components/layout/Sidebar'

export default function HomePage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <div className="flex gap-6">
        <Sidebar />
        <div className="flex-1 min-w-0 space-y-6">
          <LiveStream />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <NoticePreview />
            <PopularPosts />
          </div>
          <LatestVideos />
        </div>
      </div>
    </div>
  )
}

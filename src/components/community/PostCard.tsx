import Link from 'next/link'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Heart, MessageCircle, Eye, Lock } from 'lucide-react'
import { Post } from '@/types'

interface PostCardProps {
  post: Post & { user?: { nickname?: string; membershipTier?: string }; _count?: { comments: number; likedBy: number } }
}

const categoryLabels: Record<string, string> = {
  NOTICE: '공지', FREE: '자유', FANART: '팬아트', REVIEW: '방송후기', MEME: '짤', QUESTION: '질문', MEMBERSHIP: '멤버십'
}

export function PostCard({ post }: PostCardProps) {
  return (
    <Card hover className="p-4">
      <Link href={`/community/${post.id}`}>
        <div className="flex items-start gap-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <Badge variant="primary">{categoryLabels[post.category] || post.category}</Badge>
              {post.isMembershipOnly && <Lock size={14} className="text-yellow-500" />}
              <h3 className="font-semibold text-gray-900 dark:text-white truncate">{post.title}</h3>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-1 mb-2">{post.content}</p>
            <div className="flex items-center gap-4 text-xs text-gray-500 dark:text-gray-400">
              <span className="font-medium text-gray-700 dark:text-gray-300">{post.user?.nickname || '익명'}</span>
              <span>{new Date(post.createdAt).toLocaleDateString('ko-KR')}</span>
              <span className="flex items-center gap-1"><Eye size={12} />{post.views}</span>
              <span className="flex items-center gap-1"><Heart size={12} />{post.likes}</span>
              <span className="flex items-center gap-1"><MessageCircle size={12} />{post._count?.comments || 0}</span>
            </div>
          </div>
        </div>
      </Link>
    </Card>
  )
}

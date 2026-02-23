'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { Home, Megaphone, Users, Calendar, ShoppingBag, Gift, Image, Music, Gamepad2, Crown, Star, Vote, Trophy, Info, User } from 'lucide-react'

const links = [
  { href: '/', label: '홈', icon: Home },
  { href: '/notice', label: '공지사항', icon: Megaphone },
  { href: '/community', label: '커뮤니티', icon: Users },
  { href: '/schedule', label: '방송일정', icon: Calendar },
  { href: '/shop', label: '굿즈샵', icon: ShoppingBag },
  { href: '/event', label: '이벤트', icon: Gift },
  { href: '/gallery', label: '갤러리', icon: Image },
  { href: '/music', label: '음악', icon: Music },
  { href: '/minigame', label: '미니게임', icon: Gamepad2 },
  { href: '/membership', label: '멤버십', icon: Crown },
  { href: '/point-shop', label: '포인트샵', icon: Star },
  { href: '/poll', label: '투표', icon: Vote },
  { href: '/hall-of-fame', label: '명예의전당', icon: Trophy },
  { href: '/about', label: '소개', icon: Info },
  { href: '/mypage', label: '마이페이지', icon: User },
]

export function Sidebar() {
  const pathname = usePathname()
  return (
    <aside className="hidden xl:flex flex-col w-56 shrink-0">
      <nav className="sticky top-20 space-y-1">
        {links.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className={cn(
              'flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors',
              pathname === href
                ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300'
                : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-gray-100'
            )}
          >
            <Icon size={18} />
            {label}
          </Link>
        ))}
      </nav>
    </aside>
  )
}

'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { Bell, ShoppingCart, Menu, X, Radio } from 'lucide-react'
import { ThemeToggle } from '@/components/common/ThemeToggle'
import { PointDisplay } from '@/components/common/PointDisplay'
import { MembershipBadge } from '@/components/common/MembershipBadge'
import { useCartStore } from '@/store/useCartStore'
import { cn } from '@/lib/utils'

const navLinks = [
  { href: '/', label: '홈' },
  { href: '/notice', label: '공지사항' },
  { href: '/community', label: '커뮤니티' },
  { href: '/schedule', label: '방송일정' },
  { href: '/shop', label: '굿즈샵' },
  { href: '/event', label: '이벤트' },
  { href: '/gallery', label: '갤러리' },
  { href: '/music', label: '음악' },
  { href: '/minigame', label: '미니게임' },
  { href: '/membership', label: '멤버십' },
  { href: '/point-shop', label: '포인트샵' },
  { href: '/poll', label: '투표' },
  { href: '/hall-of-fame', label: '명예의전당' },
  { href: '/about', label: '소개' },
]

export function Header() {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)
  const cartItems = useCartStore((s) => s.items)
  const mockPoints = 1250
  const mockTier = 'GOLD' as const

  return (
    <header className="sticky top-0 z-40 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md border-b border-gray-200 dark:border-gray-700">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 font-bold text-xl text-purple-600 dark:text-purple-400">
            <Radio size={24} />
            <span>방송국</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1 overflow-x-auto">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'px-3 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap',
                  pathname === link.href
                    ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300'
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-2">
            <div className="hidden md:flex items-center gap-2">
              <MembershipBadge tier={mockTier} size="sm" />
              <PointDisplay points={mockPoints} size="sm" />
            </div>
            <ThemeToggle />
            <Link href="/mypage" className="relative p-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg">
              <Bell size={20} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
            </Link>
            <Link href="/shop" className="relative p-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg">
              <ShoppingCart size={20} />
              {cartItems.length > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-purple-600 text-white text-xs rounded-full flex items-center justify-center">
                  {cartItems.length}
                </span>
              )}
            </Link>
            <button
              className="lg:hidden p-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="lg:hidden border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 px-4 py-3">
          <div className="grid grid-cols-3 gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={cn(
                  'px-3 py-2 rounded-lg text-sm font-medium text-center transition-colors',
                  pathname === link.href
                    ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300'
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}

import Link from 'next/link'
import { Radio, Youtube, Twitter, Instagram, MessageCircle } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-gray-900 dark:bg-gray-950 text-gray-400 mt-auto" style={{ paddingBottom: '80px' }}>
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 text-white font-bold text-xl mb-4">
              <Radio size={24} className="text-purple-400" />
              <span>방송국</span>
            </div>
            <p className="text-sm leading-relaxed">
              여러분과 함께하는 즐거운 방송 공간입니다. 매일 새로운 컨텐츠로 찾아뵙겠습니다.
            </p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">바로가기</h4>
            <ul className="space-y-2 text-sm">
              {[['공지사항', '/notice'], ['커뮤니티', '/community'], ['방송일정', '/schedule'], ['이벤트', '/event']].map(([label, href]) => (
                <li key={href}><Link href={href} className="hover:text-white transition-colors">{label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">멤버십</h4>
            <ul className="space-y-2 text-sm">
              {[['멤버십 안내', '/membership'], ['포인트샵', '/point-shop'], ['명예의전당', '/hall-of-fame'], ['소개', '/about']].map(([label, href]) => (
                <li key={href}><Link href={href} className="hover:text-white transition-colors">{label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">소셜미디어</h4>
            <div className="flex gap-3">
              {[Youtube, Twitter, Instagram, MessageCircle].map((Icon, i) => (
                <a key={i} href="#" className="p-2 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors text-gray-400 hover:text-white">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-gray-800 text-center text-sm">
          <p>&copy; 2024 방송국. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

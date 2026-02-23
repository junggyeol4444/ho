import { Card } from '@/components/ui/Card'
import { Radio, Youtube, Calendar, Users, Heart, Star } from 'lucide-react'

const stats = [
  { icon: Users, label: '구독자', value: '12,847' },
  { icon: Youtube, label: '총 방송시간', value: '1,234시간' },
  { icon: Calendar, label: '방송 시작', value: '2023.02.01' },
  { icon: Heart, label: '총 후원자', value: '3,421명' },
]

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <div className="w-24 h-24 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
          <Radio size={40} className="text-purple-600 dark:text-purple-400" />
        </div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">방송국</h1>
        <p className="text-gray-500 dark:text-gray-400 text-lg">여러분과 함께하는 즐거운 방송 공간</p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {stats.map(({ icon: Icon, label, value }) => (
          <Card key={label} className="p-4 text-center">
            <Icon size={24} className="mx-auto mb-2 text-purple-600 dark:text-purple-400" />
            <p className="text-xl font-bold text-gray-900 dark:text-white">{value}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">{label}</p>
          </Card>
        ))}
      </div>
      <Card className="p-6 mb-6">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
          <Star size={20} className="text-yellow-500" /> 방송 소개
        </h2>
        <div className="space-y-4 text-gray-600 dark:text-gray-300">
          <p>안녕하세요! 방송국에 오신 것을 환영합니다. 저는 게임, 토크, 먹방 등 다양한 컨텐츠를 통해 여러분과 소통하고 있습니다.</p>
          <p>2023년 2월부터 시작한 방송은 여러분의 사랑과 응원 덕분에 성장할 수 있었습니다. 앞으로도 더욱 재미있고 다양한 컨텐츠로 찾아뵙겠습니다.</p>
          <p>주로 화요일, 수요일, 금요일에 방송을 진행하며, 특별 방송은 공지사항을 통해 안내드립니다. 멤버십 가입 시 더욱 다양한 혜택을 누리실 수 있습니다!</p>
        </div>
      </Card>
      <Card className="p-6">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">주요 컨텐츠</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {['🎮 게임 방송', '💬 토크 방송', '🎵 노래 방송', '🍜 먹방', '📚 공부 방송', '🎨 그림 방송'].map((content) => (
            <div key={content} className="bg-purple-50 dark:bg-purple-900/20 rounded-lg px-4 py-3 text-sm font-medium text-purple-700 dark:text-purple-300 text-center">
              {content}
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}

import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Calendar, Gift, Trophy, HelpCircle } from 'lucide-react'

const mockEvents = [
  { id: '1', title: '신년 팬아트 이벤트', description: '2024 새해를 맞이하여 팬아트를 모집합니다! 우수작에게는 포인트와 특별 뱃지를 드립니다.', type: 'OTHER', startDate: '2024-01-01', endDate: '2024-01-31', isActive: true },
  { id: '2', title: '구독자 1만 기념 추첨 이벤트', description: '구독자 1만명 달성을 기념하여 특별 경품을 추첨합니다. 굿즈, 포인트 등 다양한 상품이 준비되어 있습니다!', type: 'RAFFLE', startDate: '2024-01-10', endDate: '2024-01-20', isActive: true },
  { id: '3', title: '방송 퀴즈 이벤트', description: '방송 중에 나오는 퀴즈를 맞추면 포인트를 드립니다. 매주 수요일 방송에서 진행됩니다!', type: 'QUIZ', startDate: '2024-01-15', endDate: '2024-02-15', isActive: true },
  { id: '4', title: '방송 1주년 기념 이벤트', description: '방송 시작 1주년을 기념하는 특별 이벤트입니다. 다양한 혜택이 준비되어 있으니 기대해주세요!', type: 'ANNIVERSARY', startDate: '2024-02-01', endDate: '2024-02-07', isActive: false },
]

const typeIcons: Record<string, React.ReactNode> = {
  RAFFLE: <Gift size={20} />,
  QUIZ: <HelpCircle size={20} />,
  ANNIVERSARY: <Trophy size={20} />,
  OTHER: <Calendar size={20} />,
}

const typeLabels: Record<string, string> = { RAFFLE: '추첨', QUIZ: '퀴즈', ANNIVERSARY: '기념', OTHER: '기타' }

export default function EventPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">이벤트</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">다양한 이벤트에 참여하고 포인트를 획득하세요</p>
      </div>
      <div className="grid gap-4">
        {mockEvents.map((event) => (
          <Card key={event.id} className="p-5">
            <div className="flex items-start gap-4">
              <div className={`p-3 rounded-xl ${event.isActive ? 'bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400' : 'bg-gray-100 dark:bg-gray-700 text-gray-400'}`}>
                {typeIcons[event.type]}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-bold text-gray-900 dark:text-white">{event.title}</h3>
                  <Badge variant={event.isActive ? 'success' : 'default'}>{event.isActive ? '진행중' : '종료'}</Badge>
                  <Badge variant="primary">{typeLabels[event.type]}</Badge>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">{event.description}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
                    <Calendar size={12} /> {event.startDate} ~ {event.endDate}
                  </div>
                  {event.isActive && <Button size="sm">참여하기</Button>}
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}

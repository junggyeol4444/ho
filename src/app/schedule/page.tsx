import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Clock, Lock, Coffee } from 'lucide-react'

const days = ['일', '월', '화', '수', '목', '금', '토']
const mockSchedule = [
  { id: '1', dayOfWeek: 0, startTime: '18:00', endTime: '21:00', title: '일요일 정기방송', description: '주간 게임 방송', isMembershipOnly: false, isDayOff: false },
  { id: '2', dayOfWeek: 1, startTime: '', endTime: '', title: '휴방', description: '월요일은 쉬어요', isMembershipOnly: false, isDayOff: true },
  { id: '3', dayOfWeek: 2, startTime: '20:00', endTime: '23:00', title: '화요일 토크방송', description: '팬들과 수다', isMembershipOnly: false, isDayOff: false },
  { id: '4', dayOfWeek: 3, startTime: '19:00', endTime: '22:00', title: '수요일 게임방송', description: 'FPS 게임 방송', isMembershipOnly: false, isDayOff: false },
  { id: '5', dayOfWeek: 4, startTime: '', endTime: '', title: '휴방', description: '', isMembershipOnly: false, isDayOff: true },
  { id: '6', dayOfWeek: 5, startTime: '19:00', endTime: '23:00', title: '금요일 특집방송', description: '이번 주 특별 컨텐츠', isMembershipOnly: false, isDayOff: false },
  { id: '7', dayOfWeek: 6, startTime: '14:00', endTime: '18:00', title: '토요일 멤버십 방송', description: '멤버십 전용 방송', isMembershipOnly: true, isDayOff: false },
]

export default function SchedulePage() {
  const today = new Date().getDay()
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">방송 일정</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">주간 방송 스케줄을 확인하세요</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {mockSchedule.map((item) => (
          <Card
            key={item.id}
            className={`p-4 ${item.dayOfWeek === today ? 'ring-2 ring-purple-500' : ''}`}
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${
                  item.isDayOff ? 'bg-gray-200 dark:bg-gray-700 text-gray-500' :
                  item.isMembershipOnly ? 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700' :
                  'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300'
                }`}>
                  {days[item.dayOfWeek]}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-gray-900 dark:text-white">{item.title}</h3>
                    {item.dayOfWeek === today && <Badge variant="primary">오늘</Badge>}
                  </div>
                  {item.description && (
                    <p className="text-sm text-gray-500 dark:text-gray-400">{item.description}</p>
                  )}
                </div>
              </div>
              <div className="flex flex-col items-end gap-1">
                {item.isDayOff ? (
                  <div className="flex items-center gap-1 text-gray-400"><Coffee size={14} /><span className="text-xs">휴방</span></div>
                ) : (
                  <>
                    <div className="flex items-center gap-1 text-sm text-gray-600 dark:text-gray-300">
                      <Clock size={14} />{item.startTime} ~ {item.endTime}
                    </div>
                    {item.isMembershipOnly && (
                      <div className="flex items-center gap-1 text-xs text-yellow-600">
                        <Lock size={12} /> 멤버십 전용
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>
      <Card className="mt-6 p-4 bg-purple-50 dark:bg-purple-900/20 border-purple-200 dark:border-purple-800">
        <p className="text-sm text-purple-700 dark:text-purple-300">
          📢 일정은 상황에 따라 변경될 수 있습니다. 공지사항을 확인해주세요!
        </p>
      </Card>
    </div>
  )
}

import { NextResponse } from 'next/server'

const mockSchedule = [
  { id: '1', dayOfWeek: 0, startTime: '18:00', endTime: '21:00', title: '일요일 정기방송', description: '주간 게임 방송', isMembershipOnly: false, isDayOff: false },
  { id: '2', dayOfWeek: 1, startTime: '', endTime: '', title: '휴방', description: '월요일은 쉬어요', isMembershipOnly: false, isDayOff: true },
  { id: '3', dayOfWeek: 2, startTime: '20:00', endTime: '23:00', title: '화요일 토크방송', description: '팬들과 수다', isMembershipOnly: false, isDayOff: false },
  { id: '4', dayOfWeek: 3, startTime: '19:00', endTime: '22:00', title: '수요일 게임방송', description: 'FPS 게임 방송', isMembershipOnly: false, isDayOff: false },
  { id: '5', dayOfWeek: 4, startTime: '', endTime: '', title: '휴방', description: '', isMembershipOnly: false, isDayOff: true },
  { id: '6', dayOfWeek: 5, startTime: '19:00', endTime: '23:00', title: '금요일 특집방송', description: '이번 주 특별 컨텐츠', isMembershipOnly: false, isDayOff: false },
  { id: '7', dayOfWeek: 6, startTime: '14:00', endTime: '18:00', title: '토요일 멤버십 방송', description: '멤버십 전용 방송', isMembershipOnly: true, isDayOff: false },
]

export async function GET() {
  return NextResponse.json({ schedule: mockSchedule })
}

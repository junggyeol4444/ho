import { NextResponse } from 'next/server'

const mockNotifications = [
  { id: '1', userId: '1', type: 'POST', message: '새 공지사항이 등록되었습니다.', isRead: false, link: '/notice', createdAt: new Date().toISOString() },
  { id: '2', userId: '1', type: 'POINT', message: '출석 체크 완료! 10P를 획득했습니다.', isRead: false, link: '/point-shop', createdAt: new Date().toISOString() },
  { id: '3', userId: '1', type: 'EVENT', message: '신년 이벤트에 참여해보세요!', isRead: true, link: '/event', createdAt: new Date().toISOString() },
]

export async function GET() {
  return NextResponse.json({ notifications: mockNotifications })
}

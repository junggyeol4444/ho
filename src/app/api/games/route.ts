import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  const body = await request.json()
  const { gameType } = body

  let result = { success: true, pointsEarned: 0, message: '', result: '' }

  switch (gameType) {
    case 'ATTENDANCE':
      result = { success: true, pointsEarned: 10, message: '출석 체크 완료!', result: '출석' }
      break
    case 'ROULETTE':
      const prizes = [10, 20, 50, 100, 5, 30]
      const points = prizes[Math.floor(Math.random() * prizes.length)]
      result = { success: true, pointsEarned: points, message: `${points}P 획득!`, result: `${points}P` }
      break
    case 'QUIZ':
      result = { success: true, pointsEarned: 30, message: '정답! 30P 획득!', result: '정답' }
      break
    case 'RANDOM_BOX':
      const boxPrizes = ['10P', '50P', '100P', '특별 뱃지', '닉네임 색상권']
      const prize = boxPrizes[Math.floor(Math.random() * boxPrizes.length)]
      result = { success: true, pointsEarned: 0, message: `${prize} 획득!`, result: prize }
      break
  }

  return NextResponse.json(result)
}

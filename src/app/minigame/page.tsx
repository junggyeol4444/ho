'use client'
import { useState } from 'react'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { useToast } from '@/components/ui/Toast'
import { Calendar, RotateCcw, HelpCircle, Package, Coins, Trophy } from 'lucide-react'

export default function MinigamePage() {
  const { showToast } = useToast()
  const [attendanceDone, setAttendanceDone] = useState(false)
  const [spinning, setSpinning] = useState(false)
  const [rouletteResult, setRouletteResult] = useState<string | null>(null)
  const [quizAnswer, setQuizAnswer] = useState<string | null>(null)
  const [boxOpened, setBoxOpened] = useState(false)
  const [boxResult, setBoxResult] = useState<string | null>(null)
  const [totalPoints, setTotalPoints] = useState(1250)

  const handleAttendance = () => {
    setAttendanceDone(true)
    setTotalPoints((p) => p + 10)
    showToast('출석 체크 완료! +10P', 'success')
  }

  const handleRoulette = () => {
    setSpinning(true)
    setTimeout(() => {
      const prizes = ['10P', '20P', '50P', '100P', '5P', '30P']
      const result = prizes[Math.floor(Math.random() * prizes.length)]
      setRouletteResult(result)
      setSpinning(false)
      showToast(`룰렛 결과: ${result} 획득!`, 'success')
    }, 2000)
  }

  const handleQuiz = (answer: string) => {
    setQuizAnswer(answer)
    if (answer === 'b') {
      setTotalPoints((p) => p + 30)
      showToast('정답입니다! +30P', 'success')
    } else {
      showToast('틀렸습니다. 다시 도전해보세요!', 'error')
    }
  }

  const handleBox = () => {
    const prizes = ['10P', '50P', '100P', '특별 뱃지 🌟', '닉네임 색상권 🎨']
    const result = prizes[Math.floor(Math.random() * prizes.length)]
    setBoxResult(result)
    setBoxOpened(true)
    showToast(`랜덤박스: ${result} 획득!`, 'success')
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">미니게임</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">게임으로 포인트를 획득하세요</p>
        </div>
        <div className="flex items-center gap-2 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 px-4 py-2 rounded-xl">
          <Coins size={18} className="text-yellow-500" />
          <span className="font-bold text-yellow-700 dark:text-yellow-400">{totalPoints.toLocaleString()}P</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Attendance */}
        <Card className="p-5">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg">
              <Calendar size={20} className="text-green-600" />
            </div>
            <div>
              <h3 className="font-bold text-gray-900 dark:text-white">출석 체크</h3>
              <p className="text-sm text-gray-500">매일 10P 획득</p>
            </div>
          </div>
          {attendanceDone ? (
            <div className="text-center py-4">
              <Badge variant="success" className="text-sm px-4 py-2">✅ 오늘 출석 완료!</Badge>
              <p className="text-sm text-gray-500 mt-2">내일 다시 도전해보세요</p>
            </div>
          ) : (
            <Button className="w-full" onClick={handleAttendance}>
              <Calendar size={16} className="mr-2" />출석하기 (+10P)
            </Button>
          )}
        </Card>

        {/* Roulette */}
        <Card className="p-5">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
              <RotateCcw size={20} className="text-purple-600" />
            </div>
            <div>
              <h3 className="font-bold text-gray-900 dark:text-white">룰렛</h3>
              <p className="text-sm text-gray-500">5~100P 랜덤 획득</p>
            </div>
          </div>
          <div className="text-center py-2 mb-3">
            <div className={`text-4xl ${spinning ? 'animate-spin' : ''}`}>🎰</div>
            {rouletteResult && !spinning && (
              <p className="text-lg font-bold text-purple-600 mt-2">{rouletteResult} 획득!</p>
            )}
          </div>
          <Button className="w-full" onClick={handleRoulette} disabled={spinning} loading={spinning}>
            {spinning ? '돌리는 중...' : '룰렛 돌리기'}
          </Button>
        </Card>

        {/* Quiz */}
        <Card className="p-5">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
              <HelpCircle size={20} className="text-blue-600" />
            </div>
            <div>
              <h3 className="font-bold text-gray-900 dark:text-white">퀴즈</h3>
              <p className="text-sm text-gray-500">정답 시 30P 획득</p>
            </div>
          </div>
          <div className="mb-4">
            <p className="font-medium text-gray-800 dark:text-gray-200 mb-3">방송을 시작한 연도는?</p>
            <div className="space-y-2">
              {[{ id: 'a', text: '2022년' }, { id: 'b', text: '2023년' }, { id: 'c', text: '2024년' }].map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => !quizAnswer && handleQuiz(opt.id)}
                  disabled={!!quizAnswer}
                  className={`w-full text-left px-4 py-2 rounded-lg border text-sm transition-colors ${
                    quizAnswer === opt.id
                      ? opt.id === 'b' ? 'bg-green-100 border-green-500 text-green-700' : 'bg-red-100 border-red-500 text-red-700'
                      : quizAnswer && opt.id === 'b' ? 'bg-green-100 border-green-500 text-green-700'
                      : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'
                  }`}
                >
                  {opt.text}
                </button>
              ))}
            </div>
          </div>
          {quizAnswer && (
            <p className="text-sm text-center text-gray-500">{quizAnswer === 'b' ? '🎉 정답입니다! +30P' : '❌ 틀렸습니다'}</p>
          )}
        </Card>

        {/* Random Box */}
        <Card className="p-5">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-orange-100 dark:bg-orange-900/30 rounded-lg">
              <Package size={20} className="text-orange-600" />
            </div>
            <div>
              <h3 className="font-bold text-gray-900 dark:text-white">랜덤박스</h3>
              <p className="text-sm text-gray-500">랜덤 아이템 획득</p>
            </div>
          </div>
          <div className="text-center py-2 mb-3">
            <div className={`text-4xl cursor-pointer transition-transform ${boxOpened ? 'scale-110' : 'hover:scale-105'}`}>
              {boxOpened ? '🎁' : '📦'}
            </div>
            {boxResult && (
              <p className="text-lg font-bold text-orange-600 mt-2">{boxResult} 획득!</p>
            )}
          </div>
          <Button
            className="w-full"
            variant={boxOpened ? 'secondary' : 'primary'}
            onClick={handleBox}
            disabled={boxOpened}
          >
            <Package size={16} className="mr-2" />
            {boxOpened ? '이미 열었어요!' : '박스 열기'}
          </Button>
          {boxOpened && (
            <Button className="w-full mt-2" variant="outline" size="sm" onClick={() => { setBoxOpened(false); setBoxResult(null) }}>
              <Trophy size={14} className="mr-1" /> 다시 도전 (100P 필요)
            </Button>
          )}
        </Card>
      </div>
    </div>
  )
}

'use client'
import { useState } from 'react'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Vote } from 'lucide-react'

const mockPolls = [
  {
    id: '1',
    title: '다음 방송에서 어떤 게임을 하면 좋을까요?',
    options: [
      { id: 'a', text: '마인크래프트', votes: 234 },
      { id: 'b', text: '발로란트', votes: 189 },
      { id: 'c', text: '리그 오브 레전드', votes: 156 },
      { id: 'd', text: '스타듀밸리', votes: 98 },
    ],
    endDate: '2024-01-31',
    isActive: true,
  },
  {
    id: '2',
    title: '방송 시작 시간이 언제가 좋으신가요?',
    options: [
      { id: 'a', text: '오후 7시', votes: 312 },
      { id: 'b', text: '오후 8시', votes: 456 },
      { id: 'c', text: '오후 9시', votes: 213 },
    ],
    endDate: '2024-01-25',
    isActive: false,
  },
]

export default function PollPage() {
  const [votes, setVotes] = useState<Record<string, string>>({})

  const getTotalVotes = (options: { votes: number }[]) => options.reduce((sum, o) => sum + o.votes, 0)

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">투표</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">여러분의 의견을 들려주세요</p>
      </div>
      <div className="space-y-6">
        {mockPolls.map((poll) => {
          const total = getTotalVotes(poll.options)
          const voted = votes[poll.id]
          return (
            <Card key={poll.id} className="p-5">
              <div className="flex items-center gap-2 mb-3">
                <Vote size={18} className="text-purple-600" />
                <h3 className="font-bold text-gray-900 dark:text-white">{poll.title}</h3>
                <Badge variant={poll.isActive ? 'success' : 'default'}>{poll.isActive ? '진행중' : '종료'}</Badge>
              </div>
              <div className="space-y-2 mb-4">
                {poll.options.map((opt) => {
                  const pct = total > 0 ? Math.round((opt.votes / total) * 100) : 0
                  const isSelected = voted === opt.id
                  return (
                    <div key={opt.id}>
                      <button
                        onClick={() => poll.isActive && setVotes((v) => ({ ...v, [poll.id]: opt.id }))}
                        className={`w-full text-left px-4 py-3 rounded-lg border transition-all ${
                          isSelected
                            ? 'border-purple-500 bg-purple-50 dark:bg-purple-900/20'
                            : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                        } ${!poll.isActive ? 'cursor-default' : 'cursor-pointer'}`}
                      >
                        <div className="flex justify-between text-sm mb-1">
                          <span className={isSelected ? 'text-purple-700 dark:text-purple-300 font-medium' : 'text-gray-700 dark:text-gray-300'}>{opt.text}</span>
                          <span className="text-gray-500">{pct}%</span>
                        </div>
                        <div className="h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full">
                          <div className="h-full bg-purple-500 rounded-full transition-all" style={{ width: `${pct}%` }} />
                        </div>
                      </button>
                    </div>
                  )
                })}
              </div>
              <div className="flex justify-between items-center text-sm text-gray-500 dark:text-gray-400">
                <span>총 {total.toLocaleString()}명 참여</span>
                <span>마감: {poll.endDate}</span>
              </div>
              {poll.isActive && !voted && (
                <Button size="sm" className="mt-3 w-full" onClick={() => {}}>투표하기</Button>
              )}
            </Card>
          )
        })}
      </div>
    </div>
  )
}

'use client'

const categories = ['ALL', 'FREE', 'FANART', 'REVIEW', 'MEME', 'QUESTION', 'MEMBERSHIP']
const categoryLabels: Record<string, string> = {
  ALL: '전체', FREE: '자유', FANART: '팬아트', REVIEW: '방송후기', MEME: '짤', QUESTION: '질문', MEMBERSHIP: '멤버십'
}

interface CategoryFilterProps {
  selected: string
  onChange: (cat: string) => void
}

export function CategoryFilter({ selected, onChange }: CategoryFilterProps) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => onChange(cat)}
          className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
            selected === cat
              ? 'bg-purple-600 text-white'
              : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
          }`}
        >
          {categoryLabels[cat]}
        </button>
      ))}
    </div>
  )
}

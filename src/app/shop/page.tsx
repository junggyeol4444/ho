'use client'
import { useState } from 'react'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { ShoppingCart, Package } from 'lucide-react'
import { useCartStore } from '@/store/useCartStore'
import { useToast } from '@/components/ui/Toast'
import { Product } from '@/types'

const categories = ['ALL', 'CLOTHING', 'ACCESSORY', 'DIGITAL', 'LIMITED']
const categoryLabels: Record<string, string> = { ALL: '전체', CLOTHING: '의류', ACCESSORY: '악세사리', DIGITAL: '디지털', LIMITED: '한정판' }

const mockProducts: Product[] = [
  { id: '1', name: '방송국 후드티', description: '따뜻한 방송국 로고 후드티', price: 45000, images: ['https://picsum.photos/400/400?random=10'], category: 'CLOTHING', stock: 50, isActive: true, createdAt: new Date() },
  { id: '2', name: '방송국 머그컵', description: '매일 아침 방송국과 함께', price: 15000, images: ['https://picsum.photos/400/400?random=11'], category: 'ACCESSORY', stock: 100, isActive: true, createdAt: new Date() },
  { id: '3', name: '디지털 팬북', description: '방송국 1주년 기념 디지털 팬북', price: 5000, images: ['https://picsum.photos/400/400?random=12'], category: 'DIGITAL', stock: 999, isActive: true, createdAt: new Date() },
  { id: '4', name: '한정판 포스터', description: '1000장 한정 사인 포스터', price: 25000, images: ['https://picsum.photos/400/400?random=13'], category: 'LIMITED', stock: 23, isActive: true, createdAt: new Date() },
  { id: '5', name: '방송국 스티커팩', description: '귀여운 캐릭터 스티커 모음', price: 8000, images: ['https://picsum.photos/400/400?random=14'], category: 'ACCESSORY', stock: 200, isActive: true, createdAt: new Date() },
  { id: '6', name: '방송국 티셔츠', description: '가볍고 편한 여름 티셔츠', price: 30000, images: ['https://picsum.photos/400/400?random=15'], category: 'CLOTHING', stock: 80, isActive: true, createdAt: new Date() },
]

export default function ShopPage() {
  const [selected, setSelected] = useState('ALL')
  const addItem = useCartStore((s) => s.addItem)
  const cartItems = useCartStore((s) => s.items)
  const { showToast } = useToast()
  const filtered = selected === 'ALL' ? mockProducts : mockProducts.filter((p) => p.category === selected)

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">굿즈샵</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">방송국 공식 굿즈를 만나보세요</p>
        </div>
        <div className="flex items-center gap-2 bg-purple-50 dark:bg-purple-900/20 px-3 py-2 rounded-lg">
          <ShoppingCart size={18} className="text-purple-600" />
          <span className="text-sm font-medium text-purple-700 dark:text-purple-300">장바구니 {cartItems.length}개</span>
        </div>
      </div>
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelected(cat)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
              selected === cat ? 'bg-purple-600 text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
            }`}
          >
            {categoryLabels[cat]}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filtered.map((product) => (
          <Card key={product.id} hover className="overflow-hidden">
            <div className="aspect-square bg-gray-100 dark:bg-gray-700">
              <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
            </div>
            <div className="p-3">
              {product.category === 'LIMITED' && <Badge variant="danger" className="mb-1">한정판</Badge>}
              {product.stock < 30 && <Badge variant="warning" className="mb-1">재고 {product.stock}개</Badge>}
              <h3 className="font-semibold text-sm text-gray-900 dark:text-white mb-1">{product.name}</h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 mb-2 line-clamp-2">{product.description}</p>
              <div className="flex items-center justify-between">
                <span className="font-bold text-purple-600 dark:text-purple-400">{product.price.toLocaleString()}원</span>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => { addItem(product); showToast('장바구니에 추가되었습니다!', 'success') }}
                >
                  <Package size={14} />
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}

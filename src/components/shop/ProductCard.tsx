'use client'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { ShoppingCart } from 'lucide-react'
import { Product } from '@/types'
import { useCartStore } from '@/store/useCartStore'
import { useToast } from '@/components/ui/Toast'

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((s) => s.addItem)
  const { showToast } = useToast()

  return (
    <Card hover className="overflow-hidden">
      <div className="aspect-square bg-gray-100 dark:bg-gray-700">
        {product.images[0] && (
          <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
        )}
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
            <ShoppingCart size={14} />
          </Button>
        </div>
      </div>
    </Card>
  )
}

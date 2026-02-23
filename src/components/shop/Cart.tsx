'use client'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { useCartStore } from '@/store/useCartStore'
import { Minus, Plus, Trash2, ShoppingCart } from 'lucide-react'

export function Cart() {
  const { items, removeItem, updateQuantity, total, clearCart } = useCartStore()

  if (items.length === 0) {
    return (
      <Card className="p-8 text-center">
        <ShoppingCart size={40} className="mx-auto mb-3 text-gray-300 dark:text-gray-600" />
        <p className="text-gray-500 dark:text-gray-400">장바구니가 비어있어요</p>
      </Card>
    )
  }

  return (
    <Card className="overflow-hidden">
      <div className="divide-y divide-gray-100 dark:divide-gray-700">
        {items.map((item) => (
          <div key={item.id} className="p-4 flex items-center gap-3">
            <div className="w-12 h-12 bg-gray-100 dark:bg-gray-700 rounded-lg shrink-0">
              {item.product.images[0] && (
                <img src={item.product.images[0]} alt={item.product.name} className="w-full h-full object-cover rounded-lg" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-sm text-gray-900 dark:text-white truncate">{item.product.name}</p>
              <p className="text-sm text-purple-600">{item.product.price.toLocaleString()}원</p>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))} className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded">
                <Minus size={14} />
              </button>
              <span className="w-6 text-center text-sm">{item.quantity}</span>
              <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded">
                <Plus size={14} />
              </button>
              <button onClick={() => removeItem(item.id)} className="p-1 text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded ml-1">
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>
      <div className="p-4 border-t border-gray-100 dark:border-gray-700">
        <div className="flex justify-between font-bold text-gray-900 dark:text-white mb-3">
          <span>합계</span>
          <span>{total().toLocaleString()}원</span>
        </div>
        <Button className="w-full">결제하기</Button>
      </div>
    </Card>
  )
}

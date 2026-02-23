'use client'
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { CartItem, Product } from '@/types'

interface CartStore {
  items: (CartItem & { product: Product })[]
  addItem: (product: Product, quantity?: number, options?: Record<string, string>) => void
  removeItem: (itemId: string) => void
  updateQuantity: (itemId: string, quantity: number) => void
  clearCart: () => void
  total: () => number
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (product, quantity = 1, options) => {
        const existing = get().items.find(
          (i) => i.productId === product.id && JSON.stringify(i.options) === JSON.stringify(options)
        )
        if (existing) {
          set((s) => ({
            items: s.items.map((i) =>
              i.id === existing.id ? { ...i, quantity: i.quantity + quantity } : i
            ),
          }))
        } else {
          const newItem: CartItem & { product: Product } = {
            id: crypto.randomUUID(),
            userId: '',
            productId: product.id,
            quantity,
            options,
            product,
          }
          set((s) => ({ items: [...s.items, newItem] }))
        }
      },
      removeItem: (itemId) =>
        set((s) => ({ items: s.items.filter((i) => i.id !== itemId) })),
      updateQuantity: (itemId, quantity) =>
        set((s) => ({
          items: s.items.map((i) => (i.id === itemId ? { ...i, quantity } : i)),
        })),
      clearCart: () => set({ items: [] }),
      total: () => get().items.reduce((sum, i) => sum + i.product.price * i.quantity, 0),
    }),
    { name: 'cart-store' }
  )
)

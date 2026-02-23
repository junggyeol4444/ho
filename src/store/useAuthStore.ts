'use client'
import { create } from 'zustand'
import { User } from '@/types'

interface AuthStore {
  user: User | null
  points: number
  setUser: (user: User | null) => void
  setPoints: (points: number) => void
  addPoints: (amount: number) => void
}

export const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  points: 0,
  setUser: (user) => set({ user }),
  setPoints: (points) => set({ points }),
  addPoints: (amount) => set((s) => ({ points: s.points + amount })),
}))

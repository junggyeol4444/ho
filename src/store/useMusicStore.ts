'use client'
import { create } from 'zustand'
import { Music } from '@/types'

interface MusicStore {
  currentTrack: Music | null
  playlist: Music[]
  isPlaying: boolean
  volume: number
  currentTime: number
  duration: number
  setTrack: (track: Music) => void
  setPlaylist: (playlist: Music[]) => void
  togglePlay: () => void
  setVolume: (volume: number) => void
  setCurrentTime: (time: number) => void
  setDuration: (duration: number) => void
  nextTrack: () => void
  prevTrack: () => void
}

export const useMusicStore = create<MusicStore>((set, get) => ({
  currentTrack: null,
  playlist: [],
  isPlaying: false,
  volume: 0.7,
  currentTime: 0,
  duration: 0,
  setTrack: (track) => set({ currentTrack: track, isPlaying: true }),
  setPlaylist: (playlist) => set({ playlist }),
  togglePlay: () => set((s) => ({ isPlaying: !s.isPlaying })),
  setVolume: (volume) => set({ volume }),
  setCurrentTime: (currentTime) => set({ currentTime }),
  setDuration: (duration) => set({ duration }),
  nextTrack: () => {
    const { playlist, currentTrack } = get()
    if (!currentTrack || playlist.length === 0) return
    const idx = playlist.findIndex((t) => t.id === currentTrack.id)
    const next = playlist[(idx + 1) % playlist.length]
    set({ currentTrack: next, isPlaying: true })
  },
  prevTrack: () => {
    const { playlist, currentTrack } = get()
    if (!currentTrack || playlist.length === 0) return
    const idx = playlist.findIndex((t) => t.id === currentTrack.id)
    const prev = playlist[(idx - 1 + playlist.length) % playlist.length]
    set({ currentTrack: prev, isPlaying: true })
  },
}))

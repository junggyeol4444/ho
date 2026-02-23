'use client'
import { useState, useRef, useEffect } from 'react'
import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX, Music, ChevronUp, ChevronDown } from 'lucide-react'
import { useMusicStore } from '@/store/useMusicStore'
import { cn } from '@/lib/utils'

export function MiniPlayer() {
  const { currentTrack, isPlaying, volume, currentTime, duration, togglePlay, setVolume, setCurrentTime, setDuration, nextTrack, prevTrack } = useMusicStore()
  const [collapsed, setCollapsed] = useState(false)
  const [muted, setMuted] = useState(false)
  const audioRef = useRef<HTMLAudioElement>(null)

  useEffect(() => {
    if (!audioRef.current) return
    if (isPlaying) {
      audioRef.current.play().catch(() => {})
    } else {
      audioRef.current.pause()
    }
  }, [isPlaying, currentTrack])

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = muted ? 0 : volume
    }
  }, [volume, muted])

  const progress = duration ? (currentTime / duration) * 100 : 0

  const formatTime = (t: number) => {
    const m = Math.floor(t / 60)
    const s = Math.floor(t % 60)
    return `${m}:${s.toString().padStart(2, '0')}`
  }

  if (!currentTrack && collapsed) return null

  return (
    <div
      className={cn(
        'fixed bottom-0 left-0 right-0 z-50 bg-gray-900 dark:bg-gray-950 border-t border-gray-700 text-white transition-all duration-300',
        collapsed ? 'h-10' : 'h-20'
      )}
    >
      {currentTrack && (
        <audio
          ref={audioRef}
          src={currentTrack.fileUrl}
          onTimeUpdate={() => setCurrentTime(audioRef.current?.currentTime || 0)}
          onLoadedMetadata={() => setDuration(audioRef.current?.duration || 0)}
          onEnded={nextTrack}
        />
      )}

      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-full bg-gray-900 dark:bg-gray-950 border border-gray-700 border-b-0 rounded-t-lg px-4 py-1 text-gray-400 hover:text-white"
      >
        {collapsed ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
      </button>

      {!collapsed && (
        <div className="h-full flex items-center px-4 gap-4">
          {/* Track info */}
          <div className="flex items-center gap-3 w-48 shrink-0">
            <div className="w-10 h-10 bg-purple-700 rounded-lg flex items-center justify-center shrink-0">
              {currentTrack?.albumCover ? (
                <img src={currentTrack.albumCover} alt="" className="w-full h-full object-cover rounded-lg" />
              ) : (
                <Music size={18} />
              )}
            </div>
            {currentTrack ? (
              <div className="min-w-0">
                <p className="text-sm font-medium truncate">{currentTrack.title}</p>
                <p className="text-xs text-gray-400 truncate">{currentTrack.artist}</p>
              </div>
            ) : (
              <p className="text-sm text-gray-400">재생 중인 곡 없음</p>
            )}
          </div>

          {/* Controls */}
          <div className="flex-1 flex flex-col items-center gap-1">
            <div className="flex items-center gap-4">
              <button onClick={prevTrack} className="text-gray-400 hover:text-white transition-colors">
                <SkipBack size={18} />
              </button>
              <button
                onClick={togglePlay}
                className="w-9 h-9 bg-purple-600 hover:bg-purple-500 rounded-full flex items-center justify-center transition-colors"
              >
                {isPlaying ? <Pause size={18} /> : <Play size={18} />}
              </button>
              <button onClick={nextTrack} className="text-gray-400 hover:text-white transition-colors">
                <SkipForward size={18} />
              </button>
            </div>
            <div className="flex items-center gap-2 w-full max-w-md">
              <span className="text-xs text-gray-400 w-8 text-right">{formatTime(currentTime)}</span>
              <div className="flex-1 h-1 bg-gray-700 rounded-full cursor-pointer" onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect()
                const pct = (e.clientX - rect.left) / rect.width
                if (audioRef.current) audioRef.current.currentTime = pct * duration
              }}>
                <div className="h-full bg-purple-500 rounded-full" style={{ width: `${progress}%` }} />
              </div>
              <span className="text-xs text-gray-400 w-8">{formatTime(duration)}</span>
            </div>
          </div>

          {/* Volume */}
          <div className="hidden md:flex items-center gap-2 w-32">
            <button onClick={() => setMuted(!muted)} className="text-gray-400 hover:text-white">
              {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
            </button>
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={muted ? 0 : volume}
              onChange={(e) => { setVolume(Number(e.target.value)); setMuted(false) }}
              className="flex-1 accent-purple-500"
            />
          </div>
        </div>
      )}

      {collapsed && (
        <div className="h-full flex items-center px-4 gap-3">
          <button onClick={togglePlay} className="text-gray-400 hover:text-white">
            {isPlaying ? <Pause size={16} /> : <Play size={16} />}
          </button>
          <span className="text-sm text-gray-300 truncate">
            {currentTrack ? `${currentTrack.title} - ${currentTrack.artist}` : '재생 중인 곡 없음'}
          </span>
        </div>
      )}
    </div>
  )
}

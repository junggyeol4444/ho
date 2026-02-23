'use client'
import { Music } from '@/types'
import { TrackItem } from './TrackItem'
import { useMusicStore } from '@/store/useMusicStore'

interface PlaylistProps {
  tracks: Music[]
  onPlay: (track: Music) => void
}

export function Playlist({ tracks, onPlay }: PlaylistProps) {
  const { currentTrack, isPlaying } = useMusicStore()

  return (
    <div className="space-y-1">
      {tracks.map((track, i) => (
        <TrackItem
          key={track.id}
          track={track}
          index={i}
          isCurrent={currentTrack?.id === track.id}
          isPlaying={currentTrack?.id === track.id && isPlaying}
          onPlay={onPlay}
        />
      ))}
    </div>
  )
}

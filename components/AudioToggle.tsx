'use client'
import { useState, useRef, useEffect } from 'react'

export default function AudioToggle() {
  const [playing, setPlaying] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    audioRef.current = new Audio('/ambient.mp3')
    audioRef.current.loop = true
    audioRef.current.volume = 0.1
    return () => { audioRef.current?.pause() }
  }, [])

  const toggle = () => {
    if (!audioRef.current) return
    if (playing) {
      audioRef.current.pause()
    } else {
      audioRef.current.play().catch(() => {})
    }
    setPlaying(!playing)
  }

  return (
    <button
      onClick={toggle}
      aria-label={playing ? 'Mute audio' : 'Play ambient audio'}
      className="fixed top-4 right-4 z-50 w-8 h-8 flex items-center justify-center text-base text-text-muted hover:text-gold transition-colors"
    >
      {playing ? '🔊' : '🔇'}
    </button>
  )
}

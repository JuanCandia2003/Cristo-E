import { useState, useRef, useEffect } from 'react'

export default function AudioGuide({ title, description }) {
  const audioRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)

  useEffect(() => {
    /* Crear un tono de audio sintetizado como demostración */
    const ctx = new (window.AudioContext || window.webkitAudioContext)()
    const oscillator = ctx.createOscillator()
    const dest = ctx.createMediaStreamDestination()
    oscillator.connect(dest)
    oscillator.type = 'sine'
    oscillator.frequency.value = 0 // silencioso
    oscillator.start()

    if (audioRef.current) {
      audioRef.current.srcObject = dest.stream
    }

    return () => { ctx.close() }
  }, [])

  const formatTime = (t) => {
    const m = Math.floor(t / 60)
    const s = Math.floor(t % 60)
    return `${m}:${s.toString().padStart(2, '0')}`
  }

  const togglePlay = () => {
    if (!audioRef.current) return
    if (isPlaying) {
      audioRef.current.pause()
    } else {
      audioRef.current.play().catch(() => {})
    }
    setIsPlaying(!isPlaying)
  }

  const handleTimeUpdate = () => {
    if (audioRef.current) setCurrentTime(audioRef.current.currentTime)
  }

  const handleLoadedMetadata = () => {
    if (audioRef.current && audioRef.current.duration !== Infinity) {
      setDuration(audioRef.current.duration)
    } else {
      setDuration(180) // Duración simulada de 3 min
    }
  }

  const handleProgressClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const pct = x / rect.width
    if (audioRef.current && duration) {
      audioRef.current.currentTime = pct * duration
      setCurrentTime(pct * duration)
    }
  }

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0

  return (
    <div className="audio-guide" id="audio-guide">
      <audio ref={audioRef} onTimeUpdate={handleTimeUpdate} onLoadedMetadata={handleLoadedMetadata} />
      <div className="audio-guide-header">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
          <path d="M9 18V5l12-2v13"/>
          <circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>
        </svg>
        <div>
          <h3>{title || 'Guía de Audio'}</h3>
          <p>{description || 'Escucha la guía virtual del recorrido'}</p>
        </div>
      </div>
      <div className="audio-controls">
        <button className="play-btn" onClick={togglePlay} aria-label={isPlaying ? 'Pausar' : 'Reproducir'} id="play-pause-btn">
          {isPlaying ? (
            <svg viewBox="0 0 24 24"><rect x="6" y="4" width="4" height="16" rx="1" fill="white"/><rect x="14" y="4" width="4" height="16" rx="1" fill="white"/></svg>
          ) : (
            <svg viewBox="0 0 24 24"><polygon points="5,3 19,12 5,21" fill="white"/></svg>
          )}
        </button>
        <div className="progress-container">
          <div className="progress-bar" onClick={handleProgressClick} id="audio-progress">
            <div className="progress-fill" style={{ width: `${progress}%` }} />
          </div>
          <div className="time-display">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

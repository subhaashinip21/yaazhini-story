import { Heart, Music, Music2 } from 'lucide-react'
import { useState, useRef } from 'react'

export default function Footer() {
  const [playing, setPlaying] = useState(false)
  const audioRef = useRef(null)

  const toggleMusic = () => {
    const audio = audioRef.current
    if (!audio) return
    if (playing) {
      audio.pause()
    } else {
      audio.play().catch(() => {})
    }
    setPlaying(!playing)
  }

  return (
    <footer id="contact" className="relative bg-ink-900 text-lavender-100 pt-20 pb-10 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-ink-800/40 to-ink-900" />
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <div className="flex items-center justify-center gap-2 mb-6">
          <Heart className="text-blossom-400" fill="currentColor" size={22} />
          <span className="font-display text-xl font-bold">Yaazhini's Journey</span>
        </div>

        <p className="text-lavender-300 max-w-md mx-auto mb-8">
          A little corner of the internet, built with love, to keep one beautiful story safe forever.
        </p>

        <button
          onClick={toggleMusic}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass text-sm font-semibold mb-10 hover:scale-105 transition-transform"
        >
          {playing ? <Music2 size={16} className="text-blossom-300" /> : <Music size={16} />}
          {playing ? 'Pause soft music' : 'Play soft music'}
        </button>
        {/*
          Optional background music: drop an mp3 file at /public/audio/theme.mp3
          and the play/pause button above will control it.
        */}
        <audio ref={audioRef} loop src="/audio/theme.mp3" />

        <div className="border-t border-white/10 pt-8">
          <p className="font-script text-2xl text-blossom-300 mb-2">Made with endless love by</p>
          <p className="font-display text-xl font-bold">Subhi ❤️</p>
          <p className="text-lavender-300 mt-1">for My Sister Yaazhini</p>
        </div>

        <p className="mt-10 text-xs text-lavender-400">
          © {new Date().getFullYear()} Yaazhini's Journey. Built as a personal, private tribute.
        </p>
      </div>
    </footer>
  )
}

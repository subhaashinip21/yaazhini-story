import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'
import { Heart } from 'lucide-react'

export default function LoadingScreen({ onDone }) {
  const [progress, setProgress] = useState(0)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => {
        const next = Math.min(p + Math.random() * 18 + 6, 100)
        if (next >= 100) {
          clearInterval(interval)
          setTimeout(() => setVisible(false), 500)
          setTimeout(() => onDone?.(), 950)
        }
        return next
      })
    }, 220)
    return () => clearInterval(interval)
  }, [onDone])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-gradient-to-br from-lavender-100 via-blossom-50 to-peach-50 dark:from-ink-900 dark:via-ink-800 dark:to-ink-900"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <motion.div
            animate={{ scale: [1, 1.12, 1], rotate: [0, 6, -6, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="mb-6 text-blossom-500"
          >
            <Heart size={54} strokeWidth={1.5} fill="currentColor" className="drop-shadow-[0_0_18px_rgba(251,120,154,0.6)]" />
          </motion.div>
          <p className="font-display italic text-xl md:text-2xl text-ink-700 dark:text-lavender-100 mb-6 tracking-wide">
            unfolding a beautiful story...
          </p>
          <div className="w-56 h-1.5 rounded-full bg-white/50 dark:bg-white/10 overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-lavender-400 via-blossom-400 to-peach-400"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="mt-3 text-sm text-ink-500 dark:text-lavender-200 font-semibold">{Math.floor(progress)}%</p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

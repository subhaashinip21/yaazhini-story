import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, MessageCircleHeart } from 'lucide-react'
import { SectionHeading, Reveal } from './Reveal'

const STORAGE_KEY = 'yaazhini-wishes'

export default function MessagesSection() {
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')
  const [wishes, setWishes] = useState([])

  useEffect(() => {
    try {
      const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '[]')
      if (Array.isArray(saved) && saved.length) setWishes(saved)
      else {
        setWishes([
          { name: 'Subhi', message: 'I love you Akka. You inspire me every single day. ❤️' },
        ])
      }
    } catch {
      setWishes([{ name: 'Subhi', message: 'I love you Akka. You inspire me every single day. ❤️' }])
    }
  }, [])

  const submit = (e) => {
    e.preventDefault()
    if (!name.trim() || !message.trim()) return
    const next = [{ name: name.trim(), message: message.trim() }, ...wishes]
    setWishes(next)
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    setName('')
    setMessage('')
  }

  return (
    <section id="messages" className="relative section-pad bg-white dark:bg-ink-900">
      <SectionHeading
        eyebrow="For Yaazhini"
        title="Leave Her a Wish"
        subtitle="Add a little love to her wall of memories."
      />

      <div className="max-w-2xl mx-auto">
        <Reveal>
          <form onSubmit={submit} className="glass rounded-3xl p-6 sm:p-8 shadow-glass mb-10 space-y-4">
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="w-full rounded-xl px-4 py-3 bg-white/70 dark:bg-white/10 border border-white/60 dark:border-white/10 outline-none focus:ring-2 focus:ring-blossom-400 text-ink-800 dark:text-lavender-50 placeholder:text-ink-400"
            />
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write a wish or a memory for Yaazhini..."
              rows={4}
              className="w-full rounded-xl px-4 py-3 bg-white/70 dark:bg-white/10 border border-white/60 dark:border-white/10 outline-none focus:ring-2 focus:ring-blossom-400 text-ink-800 dark:text-lavender-50 placeholder:text-ink-400 resize-none"
            />
            <button
              type="submit"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-lavender-500 to-blossom-500 text-white font-semibold hover:scale-105 active:scale-95 transition-transform"
            >
              <Send size={16} /> Send Wishes
            </button>
          </form>
        </Reveal>

        <div className="space-y-4">
          <AnimatePresence>
            {wishes.map((w, i) => (
              <motion.div
                key={`${w.name}-${i}`}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="glass rounded-2xl p-5 shadow-glass flex gap-3"
              >
                <MessageCircleHeart className="text-blossom-500 shrink-0 mt-1" size={20} />
                <div>
                  <p className="text-ink-700 dark:text-lavender-100">{w.message}</p>
                  <span className="text-xs font-semibold text-ink-400 dark:text-lavender-300">— {w.name}</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}

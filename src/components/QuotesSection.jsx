import { motion } from 'framer-motion'
import { Quote } from 'lucide-react'
import { quotes } from '../data/content'

export default function QuotesSection() {
  return (
    <section className="relative py-20 bg-gradient-to-r from-lavender-500 via-blossom-500 to-peach-500 overflow-hidden">
      <div className="absolute inset-0 bg-black/10" />
      <motion.div
        className="flex gap-16 whitespace-nowrap"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 26, repeat: Infinity, ease: 'linear' }}
      >
        {[...quotes, ...quotes].map((q, i) => (
          <div key={i} className="flex items-center gap-4 shrink-0">
            <Quote className="text-white/70" size={28} />
            <span className="font-display italic text-xl sm:text-2xl text-white">{q}</span>
          </div>
        ))}
      </motion.div>
    </section>
  )
}

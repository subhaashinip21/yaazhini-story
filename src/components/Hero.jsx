import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import ParticleBackground from './ParticleBackground'
import FloatingAmbience from './FloatingAmbience'
import GirlCharacter from '../illustrations/GirlCharacter'

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-lavender-100 via-blossom-50 to-white dark:from-ink-900 dark:via-ink-800 dark:to-[#180f26]"
    >
      <ParticleBackground />
      <FloatingAmbience variant="all" />

      <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-lavender-300/40 blob" />
      <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-peach-200/50 blob" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 flex flex-col items-center text-center pt-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.85, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mb-6"
        >
          <GirlCharacter stage="celebrate" dress="#fb789a" accent="#ab88d3" className="w-40 sm:w-52 drop-shadow-[0_18px_30px_rgba(171,136,211,0.35)] animate-float" />
        </motion.div>

        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="chip glass text-blossom-600 dark:text-blossom-300 mb-5 font-script text-xl"
        >
          ✦ a life, lovingly told ✦
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.7 }}
          className="font-display text-4xl sm:text-5xl md:text-7xl font-bold leading-[1.1] text-ink-800 dark:text-lavender-50"
        >
          The Beautiful Journey <br className="hidden sm:block" />
          of <span className="gradient-text">Yaazhini</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65, duration: 0.7 }}
          className="mt-6 max-w-xl text-lg sm:text-xl text-ink-500 dark:text-lavender-200"
        >
          A story of dreams, determination, love, sacrifice, and success.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85, duration: 0.7 }}
          className="mt-10 flex flex-wrap gap-4 justify-center"
        >
          <button
            onClick={() => document.getElementById('childhood')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-7 py-3 rounded-full bg-gradient-to-r from-lavender-500 to-blossom-500 text-white font-semibold shadow-glow hover:scale-105 active:scale-95 transition-transform"
          >
            Begin Her Story
          </button>
          <button
            onClick={() => document.getElementById('timeline')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-7 py-3 rounded-full glass font-semibold text-ink-700 dark:text-lavender-100 hover:scale-105 active:scale-95 transition-transform"
          >
            View Timeline
          </button>
        </motion.div>
      </div>

      <motion.button
        onClick={() => document.getElementById('family')?.scrollIntoView({ behavior: 'smooth' })}
        aria-label="Scroll down"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-ink-500 dark:text-lavender-200"
      >
        <ChevronDown size={30} />
      </motion.button>
    </section>
  )
}

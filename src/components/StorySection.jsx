import { motion } from 'framer-motion'
import { Reveal, Eyebrow } from './Reveal'
import FloatingAmbience from './FloatingAmbience'
import GirlCharacter from '../illustrations/GirlCharacter'

export default function StorySection({
  id,
  eyebrow,
  title,
  paragraphs = [],
  stage = 'childhood',
  dress = '#fb789a',
  accent = '#ab88d3',
  reverse = false,
  bgClass = 'bg-white dark:bg-ink-900',
  ambience = 'all',
  children,
  extraBelow,
}) {
  return (
    <section id={id} className={`relative section-pad overflow-hidden ${bgClass}`}>
      <FloatingAmbience variant={ambience} />
      <div
        className={`relative z-10 max-w-6xl mx-auto grid md:grid-cols-2 gap-14 items-center ${
          reverse ? 'md:[&>*:first-child]:order-2' : ''
        }`}
      >
        <Reveal y={50} className="flex justify-center">
          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-white/40 dark:bg-white/5 blur-3xl scale-110" />
            <motion.div
              animate={{ y: [0, -14, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="relative"
            >
              <GirlCharacter stage={stage} dress={dress} accent={accent} className="w-56 sm:w-64 md:w-72 drop-shadow-xl" />
            </motion.div>
            {children}
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-ink-800 dark:text-lavender-50 mb-6 leading-tight">
            {title}
          </h2>
          <div className="space-y-4">
            {paragraphs.map((p, i) => (
              <p key={i} className="text-ink-500 dark:text-lavender-200 text-base sm:text-lg leading-relaxed">
                {p}
              </p>
            ))}
          </div>
        </Reveal>
      </div>
      {extraBelow}
    </section>
  )
}

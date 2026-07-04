import { motion } from 'framer-motion'
import { Sparkles, Dumbbell, HeartHandshake, Compass, Gem, Home } from 'lucide-react'
import { SectionHeading, Reveal } from './Reveal'
import { lifeLessons } from '../data/content'

const icons = [Sparkles, Dumbbell, HeartHandshake, Compass, Gem, Home]

export default function LifeLessonsSection() {
  return (
    <section className="relative section-pad bg-lavender-50 dark:bg-ink-800">
      <SectionHeading eyebrow="What She Taught Us" title="Life Lessons" />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {lifeLessons.map((lesson, i) => {
          const Icon = icons[i % icons.length]
          return (
            <Reveal key={lesson.title} delay={i * 0.08}>
              <motion.div
                whileHover={{ y: -8, rotate: -1 }}
                className="glass rounded-3xl p-7 h-full shadow-glass"
              >
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-lavender-400 to-blossom-400 flex items-center justify-center mb-4 text-white">
                  <Icon size={22} />
                </div>
                <h3 className="font-display text-xl font-bold text-ink-800 dark:text-lavender-50 mb-2">
                  {lesson.title}
                </h3>
                <p className="text-sm text-ink-500 dark:text-lavender-200 leading-relaxed">{lesson.text}</p>
              </motion.div>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}

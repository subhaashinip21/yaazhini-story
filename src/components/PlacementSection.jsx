import { motion } from 'framer-motion'
import StorySection from './StorySection'
import { Confetti } from '../illustrations/Decor'

export default function PlacementSection() {
  return (
    <StorySection
      id="placement"
      eyebrow="Chapter Six"
      title="Success Begins"
      stage="celebrate"
      dress="#fd8e42"
      accent="#ffe08a"
      reverse
      bgClass="bg-gradient-to-b from-peach-50 via-blossom-50 to-white dark:from-ink-800 dark:via-ink-900 dark:to-ink-900"
      ambience="sparkles"
      paragraphs={[
        'In her THIRD YEAR itself, she got placed in Volante Technologies.',
        'This became a proud moment for everyone who had watched her journey.',
      ]}
    >
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{ left: `${10 + i * 14}%`, top: `${-10 - (i % 3) * 8}%` }}
          animate={{ y: [0, 220], rotate: [0, 360], opacity: [1, 0] }}
          transition={{ duration: 3 + (i % 3), repeat: Infinity, delay: i * 0.4, ease: 'easeIn' }}
        >
          <Confetti className="w-8" />
        </motion.div>
      ))}
    </StorySection>
  )
}

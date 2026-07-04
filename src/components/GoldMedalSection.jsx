import { motion } from 'framer-motion'
import StorySection from './StorySection'

export default function GoldMedalSection() {
  return (
    <StorySection
      id="success"
      eyebrow="Chapter Seven"
      title="The Gold Medal"
      stage="graduate"
      dress="#ab88d3"
      accent="#ffe08a"
      bgClass="bg-white dark:bg-ink-900"
      ambience="sparkles"
      paragraphs={[
        'She graduated with the highest CGPA in her department.',
        'She became the Department Gold Medalist — and everyone felt proud.',
        'This was proof that hard work always wins.',
      ]}
    >
      <motion.div
        animate={{ rotate: [0, 8, -8, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-6 -right-6 w-20 h-20 rounded-full flex items-center justify-center bg-gradient-to-br from-[#ffe08a] to-[#fd8e42] shadow-glow border-4 border-white/70"
      >
        <span className="font-display text-2xl font-bold text-white drop-shadow">1st</span>
      </motion.div>
    </StorySection>
  )
}

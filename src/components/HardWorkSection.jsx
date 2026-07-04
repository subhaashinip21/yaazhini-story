import { motion } from 'framer-motion'
import StorySection from './StorySection'
import { Reveal } from './Reveal'
import FamilyAvatar from '../illustrations/FamilyAvatar'

export default function HardWorkSection() {
  return (
    <StorySection
      id="hardwork"
      eyebrow="Chapter Five"
      title="The Girl Who Never Gave Up"
      stage="study"
      dress="#ab88d3"
      accent="#fb789a"
      bgClass="bg-white dark:bg-ink-900"
      ambience="sparkles"
      paragraphs={[
        'Her parents, Periyasamy and Selvi, stood beside her through every challenge.',
        'Their encouragement became her greatest strength.',
        'She studied with complete dedication, and worked harder every single semester.',
      ]}
      extraBelow={
        <Reveal delay={0.3} className="flex justify-center gap-6 mt-14">
          {[
            { role: 'father', name: 'Periyasamy', color: '#8ed1ec' },
            { role: 'mother', name: 'Selvi', color: '#fb789a' },
          ].map((p) => (
            <motion.div key={p.name} whileHover={{ y: -6 }} className="glass rounded-2xl p-4 w-32 text-center shadow-glass">
              <div className="w-16 h-16 mx-auto mb-2">
                <FamilyAvatar role={p.role} color={p.color} />
              </div>
              <span className="text-sm font-semibold text-ink-700 dark:text-lavender-100">{p.name}</span>
            </motion.div>
          ))}
        </Reveal>
      }
    />
  )
}

import { motion } from 'framer-motion'
import { Award, BookOpen, Medal as MedalIcon, Star as StarIcon } from 'lucide-react'
import StorySection from './StorySection'
import { Reveal } from './Reveal'

const badges = [
  { icon: Award, label: 'First Rank' },
  { icon: MedalIcon, label: 'Prize Winner' },
  { icon: BookOpen, label: 'Discipline' },
  { icon: StarIcon, label: 'Admired by Teachers' },
]

export default function SchoolSection() {
  return (
    <StorySection
      id="school"
      eyebrow="Chapter Two"
      title="Lords Park Matriculation School"
      stage="school"
      dress="#8ed1ec"
      accent="#5f4d78"
      reverse
      bgClass="bg-lavender-50 dark:bg-ink-800"
      ambience="sparkles"
      paragraphs={[
        'She studied till 10th standard at Lords Park Matriculation School.',
        'She consistently secured First Rank, and won numerous competitions and prizes along the way.',
        'Teachers admired her — she was known for her discipline, intelligence, and kindness.',
      ]}
      extraBelow={
        <Reveal delay={0.3} className="max-w-4xl mx-auto mt-16 grid grid-cols-2 sm:grid-cols-4 gap-4">
          {badges.map(({ icon: Icon, label }, i) => (
            <motion.div
              key={label}
              whileHover={{ y: -6, scale: 1.03 }}
              className="glass rounded-2xl p-5 flex flex-col items-center gap-2 text-center shadow-glass"
            >
              <Icon className="text-peach-500" size={28} />
              <span className="text-sm font-semibold text-ink-700 dark:text-lavender-100">{label}</span>
            </motion.div>
          ))}
        </Reveal>
      }
    />
  )
}

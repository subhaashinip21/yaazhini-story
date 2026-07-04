import { motion } from 'framer-motion'
import StorySection from './StorySection'
import { Reveal } from './Reveal'

function MehendiPattern({ color = '#812041' }) {
  return (
    <svg viewBox="0 0 100 100" className="w-full h-full">
      <circle cx="50" cy="50" r="46" fill="none" stroke={color} strokeWidth="1.5" opacity="0.5" />
      <path
        d="M50 12 C 60 26, 74 26, 74 40 C 74 54, 60 54, 50 68 C 40 54, 26 54, 26 40 C 26 26, 40 26, 50 12 Z"
        fill="none"
        stroke={color}
        strokeWidth="2"
      />
      <circle cx="50" cy="40" r="5" fill={color} opacity="0.7" />
      {[0, 60, 120, 180, 240, 300].map((deg) => (
        <line
          key={deg}
          x1="50"
          y1="68"
          x2="50"
          y2="86"
          stroke={color}
          strokeWidth="1.4"
          transform={`rotate(${deg} 50 68)`}
          opacity="0.6"
        />
      ))}
    </svg>
  )
}

export default function MehendiSection() {
  return (
    <StorySection
      id="mehendi"
      eyebrow="Chapter Ten"
      title="The Mehendi Artist"
      stage="mehendi"
      dress="#812041"
      accent="#fd8e42"
      reverse
      bgClass="bg-gradient-to-b from-blossom-50 to-white dark:from-ink-800 dark:to-ink-900"
      ambience="sparkles"
      paragraphs={[
        'Another beautiful side of Yaazhini — she is also a talented Mehendi Artist.',
        'She creates beautiful, intricate Mehendi designs, turning quiet evenings into art.',
      ]}
      extraBelow={
        <Reveal delay={0.3} className="max-w-3xl mx-auto mt-14 grid grid-cols-2 sm:grid-cols-4 gap-4">
          {['#812041', '#ab2a52', '#5e3f84', '#7650a3'].map((c, i) => (
            <motion.div
              key={c}
              whileHover={{ scale: 1.06, rotate: 2 }}
              className="glass rounded-2xl p-4 aspect-square shadow-glass"
            >
              <MehendiPattern color={c} />
            </motion.div>
          ))}
        </Reveal>
      }
    />
  )
}

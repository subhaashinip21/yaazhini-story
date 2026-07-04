import { motion } from 'framer-motion'
import { SectionHeading, Reveal } from './Reveal'
import FamilyAvatar from '../illustrations/FamilyAvatar'
import { family } from '../data/content'

const roleKeys = ['father', 'mother', 'sister', 'self']
const colors = ['#8ed1ec', '#fb789a', '#ab88d3', '#fd8e42']

export default function FamilySection() {
  return (
    <section id="family" className="relative section-pad bg-white dark:bg-ink-900">
      <SectionHeading
        eyebrow="Meet Our Family"
        title="The People Behind Her Story"
        subtitle="Every beautiful journey is held up by the people who love us most."
      />
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
        {family.map((member, i) => (
          <Reveal key={member.name} delay={i * 0.12}>
            <motion.div
              whileHover={{ y: -8 }}
              className="glass rounded-3xl p-6 h-full flex flex-col items-center text-center shadow-glass"
            >
              <div className="w-24 h-24 mb-4">
                <FamilyAvatar role={roleKeys[i]} color={colors[i]} />
              </div>
              <h3 className="font-display text-xl font-bold text-ink-800 dark:text-lavender-50">{member.name}</h3>
              <span className="text-sm font-semibold mb-3" style={{ color: colors[i] }}>
                {member.role}
              </span>
              <p className="text-sm text-ink-500 dark:text-lavender-200 leading-relaxed">{member.description}</p>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

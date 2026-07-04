import { motion } from 'framer-motion'
import { SectionHeading, Reveal } from './Reveal'
import { galleryItems } from '../data/content'
import GirlCharacter from '../illustrations/GirlCharacter'
import FamilyAvatar from '../illustrations/FamilyAvatar'

const stageMap = {
  childhood: { stage: 'childhood', dress: '#fb789a' },
  school: { stage: 'school', dress: '#8ed1ec' },
  studying: { stage: 'study', dress: '#ab88d3' },
  medals: { stage: 'graduate', dress: '#ffe08a' },
  engineering: { stage: 'engineering', dress: '#fd8e42' },
  placement: { stage: 'celebrate', dress: '#fd8e42' },
  office: { stage: 'office', dress: '#8ed1ec' },
  mehendi: { stage: 'mehendi', dress: '#812041' },
  littlesister: { stage: 'childhood', dress: '#ab88d3' },
  celebration: { stage: 'celebrate', dress: '#fb789a' },
}

export default function GallerySection() {
  return (
    <section id="gallery" className="relative section-pad bg-lavender-50 dark:bg-ink-800">
      <SectionHeading eyebrow="Moments" title="Gallery of Her Journey" />
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 max-w-6xl mx-auto">
        {galleryItems.map((item, i) => (
          <Reveal key={item.key} delay={(i % 4) * 0.06}>
            <motion.div
              whileHover={{ scale: 1.04 }}
              className="group relative glass rounded-2xl p-5 aspect-square flex flex-col items-center justify-center overflow-hidden shadow-glass"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-lavender-200/40 to-blossom-200/40 dark:from-lavender-900/20 dark:to-blossom-900/20" />
              <motion.div className="relative z-10 w-24 transition-transform duration-500 group-hover:scale-110">
                {item.key === 'family' ? (
                  <div className="flex gap-1">
                    <div className="w-10 h-10">
                      <FamilyAvatar role="father" color="#8ed1ec" />
                    </div>
                    <div className="w-10 h-10">
                      <FamilyAvatar role="mother" color="#fb789a" />
                    </div>
                  </div>
                ) : (
                  <GirlCharacter
                    stage={stageMap[item.key]?.stage || 'childhood'}
                    dress={stageMap[item.key]?.dress || '#fb789a'}
                  />
                )}
              </motion.div>
              <span className="relative z-10 mt-3 text-sm font-semibold text-ink-700 dark:text-lavender-100 text-center">
                {item.label}
              </span>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

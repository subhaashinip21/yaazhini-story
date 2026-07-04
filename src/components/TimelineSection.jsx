import { motion } from 'framer-motion'
import { SectionHeading, Reveal } from './Reveal'
import { timelineSteps } from '../data/content'

export default function TimelineSection() {
  return (
    <section id="timeline" className="relative section-pad bg-white dark:bg-ink-900 overflow-hidden">
      <SectionHeading eyebrow="The Path So Far" title="Her Timeline" subtitle="Every step, in order." />

      <div className="relative max-w-2xl mx-auto">
        <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-lavender-300 via-blossom-300 to-peach-300 sm:-translate-x-1/2" />

        {timelineSteps.map((step, i) => {
          const isLast = i === timelineSteps.length - 1
          const leftSide = i % 2 === 0
          return (
            <div key={step} className="relative mb-10 sm:mb-8">
              <Reveal
                delay={0.05}
                y={20}
                className={`sm:w-1/2 pl-12 sm:pl-0 ${leftSide ? 'sm:pr-10 sm:ml-0 sm:text-right' : 'sm:pl-10 sm:ml-auto sm:text-left'}`}
              >
                <div
                  className={`glass rounded-2xl px-5 py-3 inline-block shadow-glass ${
                    isLast ? 'font-script text-2xl text-blossom-500' : 'font-display font-semibold text-ink-700 dark:text-lavender-100'
                  }`}
                >
                  {step}
                </div>
              </Reveal>
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="absolute left-4 sm:left-1/2 top-2 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-gradient-to-br from-lavender-500 to-blossom-500 ring-4 ring-white dark:ring-ink-900"
              />
            </div>
          )
        })}
      </div>
    </section>
  )
}

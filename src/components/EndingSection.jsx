import { Reveal } from './Reveal'
import FloatingAmbience from './FloatingAmbience'
import GirlCharacter from '../illustrations/GirlCharacter'

export default function EndingSection() {
  return (
    <section className="relative section-pad text-center bg-gradient-to-b from-white via-lavender-50 to-blossom-50 dark:from-ink-900 dark:via-ink-800 dark:to-ink-900 overflow-hidden">
      <FloatingAmbience variant="all" />
      <div className="relative z-10 max-w-2xl mx-auto">
        <Reveal>
          <GirlCharacter stage="bride" dress="#ab88d3" accent="#fb789a" className="w-32 mx-auto mb-8 drop-shadow-xl" />
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-ink-800 dark:text-lavender-50 mb-6">
            The Journey <span className="gradient-text">Continues...</span>
          </h2>
        </Reveal>
        <Reveal delay={0.15} className="space-y-3 text-ink-500 dark:text-lavender-200 text-lg leading-relaxed">
          <p>Some dreams change. Some roads become difficult.</p>
          <p>But beautiful souls always find their own path.</p>
          <p>
            Yaazhini continues to inspire everyone around her with kindness, determination, simplicity,
            and endless love.
          </p>
          <p className="font-script text-2xl sm:text-3xl text-blossom-500 pt-4">
            This is not the end. This is only another beautiful beginning.
          </p>
        </Reveal>
      </div>
    </section>
  )
}

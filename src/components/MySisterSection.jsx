import { Heart } from 'lucide-react'
import { Reveal, Eyebrow } from './Reveal'
import FloatingAmbience from './FloatingAmbience'
import GirlCharacter from '../illustrations/GirlCharacter'

export default function MySisterSection() {
  return (
    <section id="mysister" className="relative section-pad bg-white dark:bg-ink-900 overflow-hidden">
      <FloatingAmbience variant="flowers" />
      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <Reveal>
          <Eyebrow>My Hero</Eyebrow>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-ink-800 dark:text-lavender-50 mb-8">
            My Sister
          </h2>
        </Reveal>

        <Reveal delay={0.15} className="glass rounded-[2rem] p-8 sm:p-12 shadow-glass relative">
          <div className="flex justify-center -mt-20 mb-4">
            <GirlCharacter stage="celebrate" dress="#ab88d3" accent="#fb789a" className="w-36 drop-shadow-xl" />
          </div>
          <p className="font-script text-2xl sm:text-3xl text-blossom-500 mb-6">— written by Subhi</p>
          <p className="text-ink-600 dark:text-lavender-100 text-lg leading-relaxed mb-4">
            I am Subhi. Yaazhini is not just my sister — she is my role model.
          </p>
          <p className="text-ink-600 dark:text-lavender-100 text-lg leading-relaxed mb-4">
            She always supports me. She takes care of me. She encourages me. She inspires me to work
            hard, every single day.
          </p>
          <p className="text-ink-600 dark:text-lavender-100 text-lg leading-relaxed">
            She is my biggest blessing.
          </p>
          <div className="flex justify-center mt-8">
            <Heart className="text-blossom-500" fill="currentColor" size={28} />
          </div>
        </Reveal>
      </div>
    </section>
  )
}

import StorySection from './StorySection'
import { Reveal } from './Reveal'

export default function DreamSection() {
  return (
    <StorySection
      id="dream"
      eyebrow="Chapter Three"
      title="The Dream"
      stage="study"
      dress="#ab88d3"
      accent="#ffe08a"
      bgClass="bg-white dark:bg-ink-900"
      ambience="clouds"
      paragraphs={[
        'Since childhood, Yaazhini dreamed of becoming a doctor.',
        'She joined Velammal Vidyalaya for 11th and 12th, and prepared relentlessly for NEET.',
        'She worked incredibly hard — she sacrificed sleep, and studied day and night.',
      ]}
      extraBelow={
        <Reveal delay={0.3} className="max-w-2xl mx-auto mt-14 text-center">
          <div className="glass rounded-3xl p-8 shadow-glass">
            <p className="text-ink-600 dark:text-lavender-100 text-lg leading-relaxed italic font-display">
              Unfortunately, despite all her effort, her board marks and NEET score were not enough to
              reach that dream — one of the hardest moments of her life.
            </p>
            <p className="mt-4 text-ink-500 dark:text-lavender-300 text-sm">
              But even in that hardest moment, her hope never fully went out.
            </p>
          </div>
        </Reveal>
      }
    />
  )
}

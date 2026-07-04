import StorySection from './StorySection'
import { Rainbow } from '../illustrations/Decor'

export default function ChildhoodSection() {
  return (
    <StorySection
      id="childhood"
      eyebrow="Chapter One"
      title="A Sweet Beginning"
      stage="childhood"
      dress="#fb789a"
      accent="#ffe08a"
      bgClass="bg-gradient-to-b from-white via-lavender-50 to-white dark:from-ink-900 dark:via-ink-800 dark:to-ink-900"
      ambience="all"
      paragraphs={[
        'Yaazhini was one of the sweetest and most innocent children anyone could ever meet.',
        'She always cared for others before herself, and she made friends easily because of her kind heart.',
        'Everyone loved her — she never expected anything in return.',
        'She believed, even then, that kindness could solve everything.',
      ]}
    >
      <Rainbow className="absolute -bottom-10 -right-16 w-40 opacity-80" />
    </StorySection>
  )
}

import StorySection from './StorySection'

export default function ChennaiSection() {
  return (
    <StorySection
      id="chennai"
      eyebrow="Chapter Eight"
      title="A New Chapter in Chennai"
      stage="office"
      dress="#8ed1ec"
      accent="#5f4d78"
      reverse
      bgClass="bg-sky-50 dark:bg-ink-800"
      ambience="clouds"
      paragraphs={[
        'She moved to Chennai and started a completely new chapter.',
        'She worked professionally, learned new skills, and became stronger every single day.',
      ]}
    />
  )
}

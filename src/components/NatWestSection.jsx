import StorySection from './StorySection'

export default function NatWestSection() {
  return (
    <StorySection
      id="natwest"
      eyebrow="Chapter Nine"
      title="Another Milestone"
      stage="office"
      dress="#ab88d3"
      accent="#8ed1ec"
      bgClass="bg-white dark:bg-ink-900"
      ambience="sparkles"
      paragraphs={[
        'She later joined NatWest, and continued building her successful career.',
        'Every milestone was another reminder of just how far quiet determination can carry someone.',
      ]}
    />
  )
}

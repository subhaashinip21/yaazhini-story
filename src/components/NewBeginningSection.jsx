import StorySection from './StorySection'

export default function NewBeginningSection() {
  return (
    <StorySection
      id="college"
      eyebrow="Chapter Four"
      title={
        <>
          When One Door <span className="gradient-text">Closes...</span>
        </>
      }
      stage="engineering"
      dress="#fd8e42"
      accent="#8ed1ec"
      reverse
      bgClass="bg-peach-50 dark:bg-ink-800"
      ambience="butterflies"
      paragraphs={[
        'Although her dream changed, she never gave up. She chose Engineering at KSR College, Namakkal.',
        'She joined as a day scholar and made good friends — and as time passed, only the genuine ones stayed beside her.',
        'She learned valuable lessons there, and she grew stronger.',
      ]}
    />
  )
}

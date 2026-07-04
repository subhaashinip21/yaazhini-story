import { motion } from 'framer-motion'

export function Reveal({ children, delay = 0, y = 40, className = '', once = true }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: 0.25 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function Eyebrow({ children, className = '' }) {
  return (
    <span className={`chip glass text-blossom-600 dark:text-blossom-300 mb-4 ${className}`}>
      {children}
    </span>
  )
}

export function SectionHeading({ eyebrow, title, subtitle, center = true }) {
  return (
    <Reveal className={center ? 'text-center max-w-2xl mx-auto mb-14' : 'max-w-2xl mb-14'}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-ink-800 dark:text-lavender-50 leading-tight">
        {title}
      </h2>
      {subtitle && <p className="mt-4 text-ink-500 dark:text-lavender-200 text-lg">{subtitle}</p>}
    </Reveal>
  )
}

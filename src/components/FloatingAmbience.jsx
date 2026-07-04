import { Flower, Butterfly, Sparkle, Cloud } from '../illustrations/Decor'

// A lightweight, purely decorative absolute-positioned layer.
// variant controls which elements appear, so each section can feel distinct.
export default function FloatingAmbience({ variant = 'all', className = '' }) {
  const showFlowers = variant === 'all' || variant === 'flowers'
  const showButterflies = variant === 'all' || variant === 'butterflies'
  const showSparkles = variant === 'all' || variant === 'sparkles'
  const showClouds = variant === 'all' || variant === 'clouds'

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      {showClouds && (
        <>
          <Cloud className="absolute w-28 opacity-70 dark:opacity-20 top-10 animate-drift" />
          <Cloud className="absolute w-20 opacity-50 dark:opacity-10 top-32 animate-drift" style={{ animationDelay: '8s' }} />
        </>
      )}
      {showFlowers && (
        <>
          <Flower color="#fb789a" className="absolute w-8 left-[8%] top-[20%] animate-float" />
          <Flower color="#ab88d3" className="absolute w-6 left-[85%] top-[65%] animate-floatSlow" />
          <Flower color="#fd8e42" className="absolute w-7 left-[15%] top-[75%] animate-float" style={{ animationDelay: '2s' }} />
        </>
      )}
      {showButterflies && (
        <>
          <Butterfly className="absolute w-10 left-[75%] top-[15%] animate-floatSlow" />
          <Butterfly className="absolute w-8 left-[20%] top-[40%] animate-float" style={{ animationDelay: '1.4s' }} color="#fb789a" color2="#8ed1ec" />
        </>
      )}
      {showSparkles && (
        <>
          <Sparkle className="absolute w-4 left-[30%] top-[25%] animate-sparkle" />
          <Sparkle className="absolute w-3 left-[65%] top-[55%] animate-sparkle" style={{ animationDelay: '1s' }} />
          <Sparkle className="absolute w-3 left-[10%] top-[60%] animate-sparkle" style={{ animationDelay: '2s' }} />
          <Sparkle className="absolute w-4 left-[90%] top-[35%] animate-sparkle" style={{ animationDelay: '0.6s' }} />
        </>
      )}
    </div>
  )
}

export function Flower({ className = '', color = '#fb789a' }) {
  return (
    <svg viewBox="0 0 40 40" className={className} fill="none">
      <g>
        {[0, 60, 120, 180, 240, 300].map((deg) => (
          <ellipse
            key={deg}
            cx="20"
            cy="10"
            rx="6"
            ry="9"
            fill={color}
            opacity="0.85"
            transform={`rotate(${deg} 20 20)`}
          />
        ))}
        <circle cx="20" cy="20" r="5" fill="#ffe9d5" />
      </g>
    </svg>
  )
}

export function Butterfly({ className = '', color = '#ab88d3', color2 = '#fb789a' }) {
  return (
    <svg viewBox="0 0 60 44" className={className} fill="none">
      <path d="M30 10 C 22 -4 4 -2 4 12 C 4 24 20 24 30 14 Z" fill={color} opacity="0.9" />
      <path d="M30 10 C 38 -4 56 -2 56 12 C 56 24 40 24 30 14 Z" fill={color2} opacity="0.9" />
      <path d="M30 16 C 22 26 6 28 8 36 C 10 42 24 34 30 22 Z" fill={color} opacity="0.7" />
      <path d="M30 16 C 38 26 54 28 52 36 C 50 42 36 34 30 22 Z" fill={color2} opacity="0.7" />
      <rect x="28.5" y="8" width="3" height="26" rx="1.5" fill="#5f4d78" />
      <circle cx="30" cy="8" r="2.4" fill="#5f4d78" />
    </svg>
  )
}

export function Cloud({ className = '', color = '#ffffff' }) {
  return (
    <svg viewBox="0 0 120 60" className={className} fill="none">
      <ellipse cx="35" cy="38" rx="30" ry="18" fill={color} opacity="0.9" />
      <ellipse cx="70" cy="28" rx="34" ry="24" fill={color} opacity="0.9" />
      <ellipse cx="95" cy="40" rx="24" ry="16" fill={color} opacity="0.9" />
    </svg>
  )
}

export function Sparkle({ className = '', color = '#fff4c2' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none">
      <path
        d="M12 0 L14 9 L24 12 L14 15 L12 24 L10 15 L0 12 L10 9 Z"
        fill={color}
      />
    </svg>
  )
}

export function Rainbow({ className = '' }) {
  const bands = ['#fb789a', '#fd8e42', '#ffe08a', '#8ed1ec', '#ab88d3']
  return (
    <svg viewBox="0 0 200 100" className={className} fill="none">
      {bands.map((c, i) => (
        <path
          key={c}
          d={`M ${10 + i * 9} 100 A ${90 - i * 9} ${90 - i * 9} 0 0 1 ${190 - i * 9} 100`}
          stroke={c}
          strokeWidth="9"
          fill="none"
          strokeLinecap="round"
        />
      ))}
    </svg>
  )
}

export function Star({ className = '', color = '#fd8e42' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill={color}>
      <path d="M12 1l3.1 6.9 7.4.8-5.6 5 1.7 7.3L12 17.6 5.4 21l1.7-7.3-5.6-5 7.4-.8z" />
    </svg>
  )
}

export function Confetti({ className = '' }) {
  const colors = ['#fb789a', '#ab88d3', '#8ed1ec', '#fd8e42', '#ffe08a']
  return (
    <svg viewBox="0 0 40 40" className={className}>
      {colors.map((c, i) => (
        <rect
          key={c}
          x={4 + i * 7}
          y={2 + (i % 2) * 6}
          width="6"
          height="10"
          rx="2"
          fill={c}
          transform={`rotate(${i * 35} ${7 + i * 7} ${7 + (i % 2) * 6})`}
        />
      ))}
    </svg>
  )
}

export default function FamilyAvatar({ role = 'father', color = '#ab88d3' }) {
  const skin = '#ffd9b3'
  return (
    <svg viewBox="0 0 120 120" className="w-full h-full">
      <circle cx="60" cy="60" r="58" fill={color} opacity="0.16" />
      {/* shoulders */}
      <path d="M20 105 Q60 78 100 105 L100 115 L20 115 Z" fill={color} />
      {/* neck */}
      <rect x="52" y="62" width="16" height="14" fill={skin} />
      {/* head */}
      <circle cx="60" cy="46" r="26" fill={skin} />

      {role === 'father' && (
        <>
          <path d="M36 40 Q60 18 84 40 Q84 28 60 26 Q36 28 36 40Z" fill="#2b2b2b" />
          <path d="M48 58 Q60 64 72 58" stroke="#2b2b2b" strokeWidth="3" fill="none" strokeLinecap="round" />
        </>
      )}
      {role === 'mother' && (
        <>
          <path d="M32 46 Q30 80 40 92 Q36 60 38 40 Q60 18 82 40 Q84 60 80 92 Q90 80 88 46 Q86 18 60 16 Q34 18 32 46Z" fill="#3d2213" />
          <circle cx="60" cy="34" r="2.4" fill="#d43a66" />
        </>
      )}
      {role === 'sister' && (
        <>
          <path d="M34 44 Q32 78 44 90 Q40 58 40 40 Q60 18 80 40 Q80 58 76 90 Q88 78 86 44 Q84 16 60 16 Q36 16 34 44Z" fill="#3d2213" />
        </>
      )}
      {role === 'self' && (
        <>
          <circle cx="42" cy="34" r="9" fill="#3d2213" />
          <circle cx="78" cy="34" r="9" fill="#3d2213" />
          <path d="M36 40 Q60 20 84 40 Q84 26 60 24 Q36 26 36 40Z" fill="#3d2213" />
        </>
      )}

      <circle cx="50" cy="48" r="2.6" fill="#2b1c1c" />
      <circle cx="70" cy="48" r="2.6" fill="#2b1c1c" />
      <path d="M50 58 Q60 64 70 58" stroke="#b5473f" strokeWidth="2.5" fill="none" strokeLinecap="round" />
    </svg>
  )
}

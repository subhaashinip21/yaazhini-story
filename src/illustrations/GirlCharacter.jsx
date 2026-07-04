// A single consistent cartoon-girl character, restyled per life stage.
// stage: 'childhood' | 'school' | 'study' | 'engineering' | 'graduate' | 'office' | 'mehendi' | 'celebrate' | 'bride'
export default function GirlCharacter({ stage = 'childhood', className = '', dress = '#fb789a', accent = '#ab88d3' }) {
  const skin = '#ffd9b3'
  const hair = '#3d2213'

  const props = {
    childhood: { hairStyle: 'pigtails', prop: 'balloon', height: 0.82 },
    school: { hairStyle: 'braid', prop: 'book', height: 0.9 },
    study: { hairStyle: 'bun', prop: 'lamp', height: 1 },
    engineering: { hairStyle: 'ponytail', prop: 'laptop', height: 1 },
    graduate: { hairStyle: 'bun', prop: 'medal', height: 1 },
    office: { hairStyle: 'ponytail', prop: 'bag', height: 1 },
    mehendi: { hairStyle: 'braid', prop: 'henna', height: 1 },
    celebrate: { hairStyle: 'open', prop: 'confetti', height: 1 },
    bride: { hairStyle: 'bun', prop: 'flowers', height: 1 },
  }[stage] || { hairStyle: 'open', prop: null }

  return (
    <svg viewBox="0 0 220 320" className={className} xmlns="http://www.w3.org/2000/svg">
      {/* shadow */}
      <ellipse cx="110" cy="300" rx="70" ry="12" fill="#000" opacity="0.06" />

      {/* legs */}
      <rect x="90" y="230" width="14" height="60" rx="7" fill={skin} />
      <rect x="118" y="230" width="14" height="60" rx="7" fill={skin} />
      {/* shoes */}
      <ellipse cx="97" cy="292" rx="14" ry="8" fill={accent} />
      <ellipse cx="125" cy="292" rx="14" ry="8" fill={accent} />

      {/* dress */}
      <path d="M75 150 Q110 130 145 150 L158 240 Q110 262 62 240 Z" fill={dress} />
      <path d="M75 150 Q110 130 145 150 L150 175 Q110 190 70 175 Z" fill="#fff" opacity="0.25" />

      {/* arms */}
      <path d="M75 160 Q50 175 48 205" stroke={skin} strokeWidth="14" strokeLinecap="round" fill="none" />
      <path d="M145 160 Q170 175 172 205" stroke={skin} strokeWidth="14" strokeLinecap="round" fill="none" />

      {/* neck */}
      <rect x="100" y="118" width="20" height="20" fill={skin} />

      {/* head */}
      <circle cx="110" cy="95" r="42" fill={skin} />

      {/* hair back */}
      {props.hairStyle === 'open' && (
        <path d="M65 90 Q60 150 85 175 Q70 130 70 95 Z M155 90 Q160 150 135 175 Q150 130 150 95 Z" fill={hair} />
      )}
      {props.hairStyle === 'braid' && (
        <path d="M150 90 Q168 140 152 190 Q145 145 140 100 Z" fill={hair} />
      )}
      {props.hairStyle === 'ponytail' && (
        <path d="M148 75 Q185 90 172 150 Q158 115 140 90 Z" fill={hair} />
      )}
      {props.hairStyle === 'pigtails' && (
        <>
          <circle cx="60" cy="105" r="12" fill={hair} />
          <circle cx="160" cy="105" r="12" fill={hair} />
        </>
      )}
      {props.hairStyle === 'bun' && <circle cx="110" cy="52" r="14" fill={hair} />}

      {/* hair top */}
      <path
        d="M68 95 Q64 45 110 40 Q156 45 152 95 Q152 70 110 68 Q68 70 68 95 Z"
        fill={hair}
      />

      {/* face */}
      <circle cx="94" cy="96" r="4.5" fill="#2b1c1c" />
      <circle cx="126" cy="96" r="4.5" fill="#2b1c1c" />
      <path d="M94 112 Q110 122 126 112" stroke="#b5473f" strokeWidth="3" fill="none" strokeLinecap="round" />
      <circle cx="82" cy="106" r="6" fill="#ff9fb8" opacity="0.6" />
      <circle cx="138" cy="106" r="6" fill="#ff9fb8" opacity="0.6" />

      {/* bindi / bow for flavor */}
      {stage === 'childhood' && <circle cx="110" cy="72" r="3" fill="#d43a66" />}

      {/* prop */}
      {props.prop === 'balloon' && (
        <g>
          <line x1="172" y1="205" x2="188" y2="150" stroke="#c9c2d6" strokeWidth="2" />
          <ellipse cx="190" cy="140" rx="16" ry="20" fill={accent} />
        </g>
      )}
      {props.prop === 'book' && (
        <g>
          <rect x="55" y="198" width="34" height="24" rx="2" fill="#8ed1ec" transform="rotate(-8 72 210)" />
        </g>
      )}
      {props.prop === 'lamp' && (
        <g>
          <rect x="170" y="200" width="6" height="30" fill="#c9c2d6" />
          <path d="M158 200 L188 200 L178 182 L168 182 Z" fill="#ffe08a" />
        </g>
      )}
      {props.prop === 'laptop' && (
        <g>
          <rect x="45" y="205" width="40" height="26" rx="3" fill="#5f4d78" transform="rotate(6 65 218)" />
          <rect x="49" y="209" width="32" height="18" rx="1" fill="#8ed1ec" transform="rotate(6 65 218)" />
        </g>
      )}
      {props.prop === 'medal' && (
        <g>
          <line x1="110" y1="150" x2="110" y2="175" stroke={accent} strokeWidth="10" />
          <circle cx="110" cy="188" r="16" fill="#ffe08a" stroke="#fd8e42" strokeWidth="3" />
          <circle cx="110" cy="188" r="7" fill="#fff8e1" />
        </g>
      )}
      {props.prop === 'bag' && (
        <g>
          <rect x="42" y="195" width="26" height="32" rx="4" fill="#5f4d78" />
          <path d="M46 195 Q55 178 64 195" stroke="#5f4d78" strokeWidth="4" fill="none" />
        </g>
      )}
      {props.prop === 'henna' && (
        <g>
          <path
            d="M45 210 q6 -10 14 0 q6 -10 14 0"
            stroke={accent}
            strokeWidth="2.5"
            fill="none"
          />
        </g>
      )}
      {props.prop === 'confetti' && (
        <g>
          <circle cx="55" cy="180" r="3" fill="#fd8e42" />
          <circle cx="170" cy="170" r="3" fill="#8ed1ec" />
          <circle cx="180" cy="200" r="3" fill="#fb789a" />
          <circle cx="40" cy="205" r="3" fill="#ffe08a" />
        </g>
      )}
      {props.prop === 'flowers' && (
        <g>
          <circle cx="60" cy="205" r="6" fill="#fff" stroke={dress} strokeWidth="2" />
          <circle cx="70" cy="212" r="6" fill="#fff" stroke={dress} strokeWidth="2" />
        </g>
      )}
    </svg>
  )
}

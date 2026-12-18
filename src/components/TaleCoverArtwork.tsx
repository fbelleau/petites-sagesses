import { useId } from 'react';

export type TaleArtworkPlateId =
  | 'petit-sapin'
  | 'ciel-enfants'
  | 'maman-souris'
  | 'petite-moufette'
  | 'gardeurs-secrets'
  | 'crapaud-simbi'
  | 'trois-haches'
  | 'castor-maison'
  | 'petit-coq-sultan'
  | 'herons-tortue'
  | 'arbre-voeux'
  | 'bonnie-papillon'
  | 'le-bossu'
  | 'pantin-gerald'
  | 'arbre-sagesse'
  | 'lion-singe'
  | 'soupe-cailloux'
  | 'boite-magique'
  | 'trois-fees';

interface TaleCoverArtworkProps {
  plateId: TaleArtworkPlateId;
  alt: string;
  className?: string;
}

/**
 * Handcrafted painterly storybook plates (4:3) with varied watercolor & gouache palettes
 * for anthology entries 13–26 and 33–37.
 */
export function TaleCoverArtwork({ plateId, alt, className = '' }: TaleCoverArtworkProps) {
  const uid = useId().replace(/:/g, '');
  const g1 = `${uid}-g1`;
  const g2 = `${uid}-g2`;
  const g3 = `${uid}-g3`;
  const tex = `${uid}-tex`;

  return (
    <svg
      viewBox="0 0 800 600"
      role="img"
      aria-label={alt}
      className={`w-full h-full block ${className}`}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <filter id={tex} x="0%" y="0%" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="3" result="noise" />
          <feColorMatrix
            type="matrix"
            values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.065 0"
            in="noise"
            result="softNoise"
          />
          <feComposite in="softNoise" in2="SourceGraphic" operator="atop" />
        </filter>
      </defs>

      {plateId === 'petit-sapin' && (
        <g>
          <defs>
            <linearGradient id={g1} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1D3557" />
              <stop offset="60%" stopColor="#457B9D" />
              <stop offset="100%" stopColor="#DDE8EE" />
            </linearGradient>
            <radialGradient id={g2} cx="50%" cy="22%" r="36%">
              <stop offset="0%" stopColor="#FFF5CC" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#FFF5CC" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="800" height="600" fill={`url(#${g1})`} />
          <rect width="800" height="600" fill={`url(#${g2})`} />
          {/* Background snowy pines */}
          <path d="M0 440 Q210 385 430 430 T800 415 L800 600 L0 600 Z" fill="#EDF2F4" />
          <path d="M90 420 L145 250 L200 420 Z" fill="#2A4D3E" opacity="0.72" />
          <path d="M585 425 L650 220 L715 425 Z" fill="#244236" opacity="0.75" />
          <path d="M675 435 L730 280 L785 435 Z" fill="#1E382D" opacity="0.7" />
          {/* Tall bare winter oak & birch silhouettes */}
          <path d="M180 430 L180 180 M180 270 L130 220 M180 240 L235 195" stroke="#5C4D42" strokeWidth="10" strokeLinecap="round" opacity="0.55" />
          {/* Foreground snow mound */}
          <path d="M0 495 Q270 445 520 490 T800 475 L800 600 L0 600 Z" fill="#FAF7F0" />
          {/* Hero little fir tree */}
          <rect x="387" y="455" width="26" height="58" rx="4" fill="#6D4C3D" />
          <polygon points="400,190 315,310 485,310" fill="#2D6A4F" />
          <polygon points="400,255 290,390 510,390" fill="#265A43" />
          <polygon points="400,325 265,470 535,470" fill="#1F4D39" />
          {/* Snow caps on fir branches */}
          <path d="M400 190 L368 236 Q400 248 432 236 Z" fill="#F8FAFC" opacity="0.92" />
          <path d="M325 310 Q360 326 400 314 Q445 326 476 310" fill="none" stroke="#F8FAFC" strokeWidth="11" strokeLinecap="round" />
          <path d="M298 390 Q350 408 400 392 Q455 408 502 390" fill="none" stroke="#F8FAFC" strokeWidth="12" strokeLinecap="round" />
          {/* Little injured robin sheltered warmly in boughs */}
          <ellipse cx="445" cy="364" rx="22" ry="16" fill="#B5654D" />
          <ellipse cx="436" cy="367" rx="13" ry="11" fill="#E07A5F" />
          <circle cx="426" cy="356" r="10" fill="#8C4B38" />
          <circle cx="423" cy="354" r="2.2" fill="#1C1917" />
          <polygon points="416,356 407,360 416,362" fill="#F2CC8F" />
          {/* Warm guiding star & falling snow */}
          <path d="M400 112 L408 134 L430 142 L408 150 L400 172 L392 150 L370 142 L392 134 Z" fill="#FDE68A" />
          {[
            [115, 110, 4], [250, 150, 3], [520, 125, 4], [610, 175, 3],
            [290, 240, 3], [545, 290, 4], [150, 340, 3], [670, 355, 3.5],
          ].map(([cx, cy, r], i) => (
            <circle key={i} cx={cx} cy={cy} r={r} fill="#FFFFFF" opacity="0.82" />
          ))}
        </g>
      )}

      {plateId === 'ciel-enfants' && (
        <g>
          <defs>
            <linearGradient id={g1} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1B2A4A" />
              <stop offset="48%" stopColor="#3B6291" />
              <stop offset="80%" stopColor="#E9A85B" />
              <stop offset="100%" stopColor="#F5D08A" />
            </linearGradient>
          </defs>
          <rect width="800" height="600" fill={`url(#${g1})`} />
          {/* Low billowing clouds being lifted higher */}
          <path d="M40 245 Q130 180 230 225 Q335 155 445 215 Q560 165 660 220 Q745 190 800 240 L800 290 L0 290 Z" fill="#FAF4E8" opacity="0.45" />
          <path d="M0 190 Q120 135 260 175 Q410 115 550 175 Q685 130 800 185 L800 225 L0 225 Z" fill="#FFFDF7" opacity="0.28" />
          {/* Crescent moon & golden stars */}
          <path d="M620 96 A34 34 0 1 0 658 140 A26 26 0 1 1 620 96 Z" fill="#FDE68A" />
          {[
            [140, 88, 4], [250, 68, 3], [395, 92, 4.5], [510, 74, 3], [710, 118, 3.5],
          ].map(([cx, cy, r], i) => (
            <circle key={i} cx={cx} cy={cy} r={r} fill="#FEF3C7" opacity="0.9" />
          ))}
          {/* Warm savanna earth hills */}
          <path d="M0 465 Q230 420 480 460 T800 445 L800 600 L0 600 Z" fill="#C97B42" />
          <path d="M0 515 Q320 480 580 515 T800 500 L800 600 L0 600 Z" fill="#8C4828" />
          {/* Baobab silhouette on right */}
          <path d="M685 480 C680 425 692 385 698 355 M698 370 L660 338 M698 365 L742 332 M698 358 L705 322" stroke="#5A2E1A" strokeWidth="16" strokeLinecap="round" />
          <ellipse cx="702" cy="318" rx="68" ry="26" fill="#4B6043" opacity="0.88" />
          {/* Joyful children pushing up the sky together with long wooden sticks */}
          {[
            { x: 185, h: 95, coat: '#D95D39', stickEndX: 210, stickEndY: 200 },
            { x: 310, h: 108, coat: '#2E6F73', stickEndX: 335, stickEndY: 185 },
            { x: 435, h: 102, coat: '#E09F3E', stickEndX: 455, stickEndY: 192 },
            { x: 545, h: 92, coat: '#9E2A2B', stickEndX: 558, stickEndY: 208 },
          ].map((c, idx) => (
            <g key={idx}>
              <line x1={c.x + 14} y1={460 - c.h * 0.4} x2={c.stickEndX} y2={c.stickEndY} stroke="#59321C" strokeWidth="7" strokeLinecap="round" />
              <circle cx={c.stickEndX} cy={c.stickEndY} r="10" fill="#FDE68A" opacity="0.7" />
              <path d={`M${c.x - 16} 505 L${c.x - 8} ${460 - c.h * 0.55} L${c.x + 18} ${460 - c.h * 0.55} L${c.x + 24} 505 Z`} fill={c.coat} />
              <circle cx={c.x + 4} cy={460 - c.h * 0.72} r="17" fill="#4A2C20" />
            </g>
          ))}
        </g>
      )}

      {plateId === 'maman-souris' && (
        <g>
          <defs>
            <linearGradient id={g1} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FBF3E4" />
              <stop offset="55%" stopColor="#F3DFC1" />
              <stop offset="100%" stopColor="#DFBE92" />
            </linearGradient>
          </defs>
          <rect width="800" height="600" fill={`url(#${g1})`} />
          {/* Warm wooden pantry shelf & arches */}
          <rect x="0" y="425" width="800" height="175" fill="#C99B6B" />
          <line x1="0" y1="425" x2="800" y2="425" stroke="#8C5E35" strokeWidth="5" />
          {/* Oversized porcelain teacup & golden cheese wedge */}
          <path d="M510 330 L640 330 Q635 428 575 428 Q515 428 510 330 Z" fill="#F6F4EE" stroke="#3D5A80" strokeWidth="5" />
          <path d="M640 348 Q678 348 678 378 Q678 408 634 408" fill="none" stroke="#3D5A80" strokeWidth="7" />
          <path d="M525 365 Q575 380 625 365" fill="none" stroke="#6B8EAE" strokeWidth="4" strokeDasharray="8 6" />
          {/* Little mice peeking out of the teacup */}
          {[548, 576, 604].map((mx, i) => (
            <g key={i}>
              <circle cx={mx - 8} cy={314} r="8" fill="#A6978A" />
              <circle cx={mx + 8} cy={314} r="8" fill="#A6978A" />
              <circle cx={mx} cy={322} r="12" fill="#8D7E72" />
              <circle cx={mx - 3} cy={321} r="1.8" fill="#1C1917" />
              <circle cx={mx + 4} cy={321} r="1.8" fill="#1C1917" />
            </g>
          ))}
          {/* Mama Mouse in terracotta apron */}
          <path d="M175 425 Q140 420 120 390" fill="none" stroke="#B88B7D" strokeWidth="7" strokeLinecap="round" />
          <ellipse cx="245" cy="365" rx="64" ry="74" fill="#8C7B6E" />
          <path d="M210 350 Q245 340 285 352 L292 435 Q245 448 202 435 Z" fill="#C85A3B" />
          <path d="M225 365 L270 365 L274 422 L220 422 Z" fill="#F9F4EC" opacity="0.92" />
          <circle cx="248" cy="272" r="38" fill="#8C7B6E" />
          <circle cx="215" cy="240" r="24" fill="#8C7B6E" />
          <circle cx="217" cy="242" r="14" fill="#E6B8A2" />
          <circle cx="278" cy="238" r="24" fill="#8C7B6E" />
          <circle cx="276" cy="240" r="14" fill="#E6B8A2" />
          <circle cx="264" cy="268" r="4" fill="#1C1917" />
          <circle cx="288" cy="280" r="6" fill="#D98A7C" />
          {/* Row of playful baby mice trailing across the shelf */}
          {[365, 425, 480, 695, 740].map((bx, i) => (
            <g key={i} transform={`translate(${bx}, ${445 + (i % 2) * 16})`}>
              <path d="M-24 10 Q-40 5 -45 -6" fill="none" stroke="#C59889" strokeWidth="3.5" strokeLinecap="round" />
              <ellipse cx="0" cy="6" rx="22" ry="15" fill="#9E8F82" />
              <circle cx="10" cy="-8" r="9" fill="#9E8F82" />
              <circle cx="10" cy="-8" r="5" fill="#E6B8A2" />
              <circle cx="18" cy="3" r="2" fill="#1C1917" />
              <circle cx="23" cy="6" r="2.5" fill="#D98A7C" />
            </g>
          ))}
        </g>
      )}

      {plateId === 'petite-moufette' && (
        <g>
          <defs>
            <linearGradient id={g1} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F5E6CC" />
              <stop offset="55%" stopColor="#E6B88A" />
              <stop offset="100%" stopColor="#B86B43" />
            </linearGradient>
            <radialGradient id={g2} cx="68%" cy="38%" r="36%">
              <stop offset="0%" stopColor="#FFF7D6" stopOpacity="0.92" />
              <stop offset="100%" stopColor="#FFF7D6" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="800" height="600" fill={`url(#${g1})`} />
          <rect width="800" height="600" fill={`url(#${g2})`} />
          {/* Silver birch trunks */}
          {[95, 165, 635, 715].map((tx, i) => (
            <g key={i}>
              <rect x={tx} y="0" width={28 + (i % 2) * 8} height="475" fill="#F4EFE6" stroke="#8C7B6B" strokeWidth="2.5" />
              <line x1={tx + 4} y1={110 + i * 35} x2={tx + 20} y2={112 + i * 35} stroke="#5C4D42" strokeWidth="3" />
              <line x1={tx + 8} y1={240 + i * 25} x2={tx + 24} y2={242 + i * 25} stroke="#5C4D42" strokeWidth="3" />
            </g>
          ))}
          {/* Autumn leaf canopy & forest floor */}
          <path d="M0 445 Q240 400 500 440 T800 420 L800 600 L0 600 Z" fill="#8C583A" />
          <path d="M0 505 Q320 470 610 510 T800 490 L800 600 L0 600 Z" fill="#5D3A29" />
          {/* Glowing spirit of Mother Nature in golden foliage */}
          <circle cx="545" cy="235" r="90" fill="#FDE68A" opacity="0.28" />
          <path d="M545 180 C570 215 588 265 585 385 L505 385 C502 265 520 215 545 180 Z" fill="#4A7C59" opacity="0.82" />
          <circle cx="545" cy="182" r="26" fill="#F3D5B5" />
          <path d="M518 175 Q545 142 574 175 Q582 215 568 242 Q545 225 520 242 Q508 215 518 175 Z" fill="#D4743B" />
          {/* Cute little skunk Sophia with fluffy white-striped tail */}
          <g transform="translate(265, 430)">
            <path d="M-55 15 C-105 -55 -75 -125 -10 -105 C25 -95 10 -45 -22 -15 Z" fill="#292524" />
            <path d="M-48 2 C-85 -48 -62 -102 -12 -88 C8 -82 -2 -44 -26 -18 Z" fill="#FAF7F2" />
            <ellipse cx="10" cy="14" rx="54" ry="36" fill="#292524" />
            <path d="M-28 -8 Q12 -24 52 -6 Q28 4 -12 2 Z" fill="#FAF7F2" />
            <circle cx="62" cy="-2" r="24" fill="#292524" />
            <path d="M58 -24 L68 -16 L62 6 L54 -14 Z" fill="#FAF7F2" />
            <circle cx="72" cy="-5" r="3.2" fill="#FFFFFF" />
            <circle cx="84" cy="2" r="4" fill="#E07A5F" />
          </g>
          {/* Floating golden autumn leaves */}
          {[[375, 290], [435, 340], [335, 235], [470, 260]].map(([lx, ly], i) => (
            <ellipse key={i} cx={lx} cy={ly} rx="12" ry="6" transform={`rotate(${i * 35 - 25} ${lx} ${ly})`} fill="#E9A84C" />
          ))}
        </g>
      )}

      {plateId === 'gardeurs-secrets' && (
        <g>
          <defs>
            <linearGradient id={g1} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#D7EAF3" />
              <stop offset="55%" stopColor="#F4EFE1" />
              <stop offset="100%" stopColor="#5C948E" />
            </linearGradient>
          </defs>
          <rect width="800" height="600" fill={`url(#${g1})`} />
          {/* Luminous rainbow arching over Turtle Island */}
          {[
            ['#E06D53', 280],
            ['#F2A65A', 262],
            ['#F4D35E', 244],
            ['#6AB587', 226],
            ['#4A89B8', 208],
          ].map(([col, rad], i) => (
            <path
              key={i}
              d={`M${400 - Number(rad)} 415 A${rad} ${rad} 0 0 1 ${400 + Number(rad)} 415`}
              fill="none"
              stroke={String(col)}
              strokeWidth="16"
              opacity="0.72"
            />
          ))}
          {/* Pine ridge & river */}
          <path d="M0 400 Q220 355 430 390 T800 375 L800 600 L0 600 Z" fill="#3B6E5C" />
          <path d="M0 445 Q300 415 550 450 T800 435 L800 600 L0 600 Z" fill="#468189" />
          <path d="M0 495 Q190 465 360 515 L360 600 L0 600 Z" fill="#638761" />
          {/* Little Wolf holding glowing rainbow secret pouch */}
          <g transform="translate(205, 440)">
            <ellipse cx="0" cy="18" rx="44" ry="30" fill="#7D848B" />
            <circle cx="24" cy="-24" r="24" fill="#8C939A" />
            <polygon points="8,-42 16,-66 28,-44" fill="#6F767D" />
            <polygon points="28,-44 40,-66 44,-38" fill="#6F767D" />
            <circle cx="32" cy="-26" r="3" fill="#1C1917" />
            <circle cx="48" cy="-18" r="4" fill="#1C1917" />
            {/* Magical glowing pouch */}
            <circle cx="62" cy="12" r="24" fill="#FDE68A" opacity="0.45" />
            <path d="M46 4 Q62 -6 76 4 L80 30 Q62 40 44 30 Z" fill="#C97046" stroke="#7F3F23" strokeWidth="2.5" />
          </g>
          {/* Leaping trout & friendly green frog on lily pad */}
          <path d="M510 475 Q545 430 582 475 Q545 495 510 475 Z" fill="#F29E4C" />
          <ellipse cx="645" cy="525" rx="52" ry="18" fill="#52946B" />
          <circle cx="642" cy="505" r="18" fill="#70B77E" />
          <circle cx="635" cy="492" r="6" fill="#70B77E" />
          <circle cx="649" cy="492" r="6" fill="#70B77E" />
          <circle cx="635" cy="491" r="2.2" fill="#1C1917" />
          <circle cx="649" cy="491" r="2.2" fill="#1C1917" />
        </g>
      )}

      {plateId === 'crapaud-simbi' && (
        <g>
          <defs>
            <linearGradient id={g1} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#143642" />
              <stop offset="50%" stopColor="#1F6F78" />
              <stop offset="100%" stopColor="#0F4C5C" />
            </linearGradient>
            <radialGradient id={g2} cx="52%" cy="32%" r="34%">
              <stop offset="0%" stopColor="#A8E6CF" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#A8E6CF" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="800" height="600" fill={`url(#${g1})`} />
          <rect width="800" height="600" fill={`url(#${g2})`} />
          {/* Moon & tropical fronds */}
          <circle cx="595" cy="120" r="46" fill="#FFF3C4" opacity="0.92" />
          <path d="M0 0 Q130 60 190 190 Q90 140 0 150 Z" fill="#1B4D3E" />
          <path d="M800 0 Q670 70 620 185 Q710 150 800 165 Z" fill="#1B4D3E" />
          {/* Shimmering river & Simbi's swirling water magic */}
          <path d="M0 375 Q240 345 470 380 T800 365 L800 600 L0 600 Z" fill="#165B6B" />
          <path d="M60 445 Q240 420 420 448 T760 440" fill="none" stroke="#8EE3D4" strokeWidth="4" opacity="0.55" />
          <path d="M120 495 Q320 475 520 500 T740 490" fill="none" stroke="#8EE3D4" strokeWidth="3" opacity="0.45" />
          {/* Mossy boulder & grumpy Monsieur Crapaud clutching Simbi's glowing golden water key */}
          <ellipse cx="320" cy="485" rx="165" ry="62" fill="#3B5249" />
          <g transform="translate(310, 412)">
            <ellipse cx="0" cy="24" rx="76" ry="52" fill="#5D7B47" />
            <ellipse cx="0" cy="40" rx="52" ry="28" fill="#C9D69B" />
            <circle cx="-30" cy="-16" r="18" fill="#5D7B47" />
            <circle cx="28" cy="-16" r="18" fill="#5D7B47" />
            <circle cx="-28" cy="-16" r="7" fill="#FDE68A" />
            <circle cx="26" cy="-16" r="7" fill="#FDE68A" />
            <circle cx="-28" cy="-16" r="3" fill="#1C1917" />
            <circle cx="26" cy="-16" r="3" fill="#1C1917" />
            {/* Grumpy brow */}
            <line x1="-44" y1="-26" x2="-14" y2="-18" stroke="#2D3E22" strokeWidth="4" strokeLinecap="round" />
            <line x1="42" y1="-26" x2="12" y2="-18" stroke="#2D3E22" strokeWidth="4" strokeLinecap="round" />
          </g>
          {/* Glowing Golden Key of Simbi */}
          <g transform="translate(505, 360) rotate(-18)">
            <circle cx="0" cy="0" r="44" fill="#FDE68A" opacity="0.28" />
            <circle cx="0" cy="0" r="22" fill="none" stroke="#F4C95D" strokeWidth="9" />
            <line x1="22" y1="0" x2="96" y2="0" stroke="#F4C95D" strokeWidth="9" strokeLinecap="round" />
            <line x1="72" y1="0" x2="72" y2="20" stroke="#F4C95D" strokeWidth="8" strokeLinecap="round" />
            <line x1="90" y1="0" x2="90" y2="16" stroke="#F4C95D" strokeWidth="8" strokeLinecap="round" />
          </g>
        </g>
      )}

      {plateId === 'trois-haches' && (
        <g>
          <defs>
            <linearGradient id={g1} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#E6F2F2" />
              <stop offset="52%" stopColor="#94C5CC" />
              <stop offset="100%" stopColor="#26547C" />
            </linearGradient>
          </defs>
          <rect width="800" height="600" fill={`url(#${g1})`} />
          {/* Distant misty coastal pines */}
          <path d="M0 325 Q180 265 360 315 T800 295 L800 375 L0 375 Z" fill="#4A7C7E" opacity="0.65" />
          {/* Sparkling emerald sea */}
          <rect x="0" y="345" width="800" height="255" fill="#2A6F7B" />
          <path d="M0 390 Q120 368 240 392 T480 390 T720 392 T800 385 L800 600 L0 600 Z" fill="#1F5864" />
          {/* Three gleaming axes rising above golden sea ripples: iron, silver, and gold */}
          {[
            { x: 255, y: 240, rot: -18, blade: '#64748B', glow: '#CBD5E1' },
            { x: 400, y: 205, rot: 0, blade: '#F59E0B', glow: '#FDE68A' },
            { x: 545, y: 240, rot: 18, blade: '#E2E8F0', glow: '#F8FAFC' },
          ].map((axe, i) => (
            <g key={i} transform={`translate(${axe.x}, ${axe.y}) rotate(${axe.rot})`}>
              <circle cx="0" cy="-22" r="46" fill={axe.glow} opacity="0.28" />
              <rect x="-7" y="-42" width="14" height="158" rx="6" fill="#8C5A3C" />
              <path d="M-8 -42 Q32 -52 46 -22 Q32 8 -8 -2 Z" fill={axe.blade} stroke="#334155" strokeWidth="2.5" />
            </g>
          ))}
          {/* Water ripples & mermaid silhouette crest */}
          <ellipse cx="400" cy="455" rx="220" ry="26" fill="none" stroke="#B8EAE6" strokeWidth="5" opacity="0.7" />
          <ellipse cx="400" cy="455" rx="135" ry="15" fill="none" stroke="#FFF7D6" strokeWidth="4" opacity="0.85" />
          {/* Wooden shoreline dock on left */}
          <path d="M0 470 L175 495 L155 565 L0 545 Z" fill="#7D5238" />
          <line x1="40" y1="476" x2="25" y2="548" stroke="#543523" strokeWidth="4" />
          <line x1="95" y1="484" x2="80" y2="555" stroke="#543523" strokeWidth="4" />
        </g>
      )}

      {plateId === 'castor-maison' && (
        <g>
          <defs>
            <linearGradient id={g1} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#6C8AA8" />
              <stop offset="50%" stopColor="#C9D8D8" />
              <stop offset="100%" stopColor="#F5DFB0" />
            </linearGradient>
          </defs>
          <rect width="800" height="600" fill={`url(#${g1})`} />
          {/* Sun breaking through clearing storm clouds */}
          <circle cx="620" cy="145" r="56" fill="#FDE68A" opacity="0.9" />
          <path d="M40 130 Q105 70 185 110 Q255 85 305 135 Q245 165 140 160 Q70 165 40 130 Z" fill="#8EA4B8" opacity="0.75" />
          {/* Forest bank & river */}
          <path d="M0 365 Q250 320 510 360 T800 340 L800 600 L0 600 Z" fill="#4F775A" />
          <path d="M0 435 Q320 400 620 440 T800 425 L800 600 L0 600 Z" fill="#3E7C8A" />
          <path d="M40 505 Q210 485 380 510" fill="none" stroke="#BCE4EB" strokeWidth="4" opacity="0.65" />
          {/* Cozy beaver lodge being rebuilt on the right */}
          <path d="M450 475 Q560 300 695 475 Z" fill="#7D5438" />
          <line x1="485" y1="445" x2="620" y2="370" stroke="#593A25" strokeWidth="10" strokeLinecap="round" />
          <line x1="510" y1="468" x2="665" y2="415" stroke="#9A6B4A" strokeWidth="9" strokeLinecap="round" />
          <line x1="540" y1="382" x2="660" y2="462" stroke="#593A25" strokeWidth="9" strokeLinecap="round" />
          {/* Determined cute beaver carrying a fresh branch */}
          <g transform="translate(275, 455)">
            <ellipse cx="-68" cy="24" rx="44" ry="18" fill="#4A362B" />
            <ellipse cx="0" cy="14" rx="58" ry="44" fill="#8A5A3B" />
            <circle cx="48" cy="-16" r="28" fill="#8A5A3B" />
            <circle cx="58" cy="-22" r="3.5" fill="#1C1917" />
            <rect x="65" y="-6" width="8" height="12" rx="2" fill="#FFFDF7" />
            <line x1="25" y1="22" x2="135" y2="-18" stroke="#5E3B22" strokeWidth="11" strokeLinecap="round" />
            <circle cx="136" cy="-20" r="10" fill="#639A67" />
            <circle cx="120" cy="-28" r="8" fill="#74B077" />
          </g>
        </g>
      )}

      {plateId === 'petit-coq-sultan' && (
        <g>
          <defs>
            <linearGradient id={g1} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1D3A5F" />
              <stop offset="55%" stopColor="#326C85" />
              <stop offset="100%" stopColor="#E6B86A" />
            </linearGradient>
          </defs>
          <rect width="800" height="600" fill={`url(#${g1})`} />
          {/* Golden palace domes & ornate arch */}
          <path d="M510 240 Q590 95 670 240 Z" fill="#E9B949" />
          <rect x="520" y="240" width="140" height="220" fill="#F2DEC0" />
          <path d="M120 560 L120 220 Q120 110 290 110 Q460 110 460 220 L460 560 Z" fill="#C9593B" stroke="#F4C95D" strokeWidth="10" />
          <path d="M165 530 L165 235 Q165 155 290 155 Q415 155 415 235 L415 530 Z" fill="#F9EFE0" />
          {/* Window sill & glittering gold coins */}
          <rect x="100" y="455" width="380" height="32" rx="8" fill="#9E3B2B" />
          {[195, 225, 250, 385, 412].map((cx, i) => (
            <circle key={i} cx={cx} cy={448 - (i % 2) * 8} r="13" fill="#F4C430" stroke="#B8860B" strokeWidth="2.5" />
          ))}
          {/* Proud fearless Little Rooster crowing on the sill */}
          <g transform="translate(295, 370)">
            <path d="M-45 12 C-95 -45 -105 15 -72 52" fill="#1D5C63" />
            <path d="M-38 20 C-88 -20 -95 30 -64 60" fill="#2E7D6F" />
            <ellipse cx="0" cy="24" rx="52" ry="42" fill="#C83E2B" />
            <path d="M20 0 Q55 -48 48 -72 Q22 -64 16 -18 Z" fill="#E07A2E" />
            <circle cx="44" cy="-64" r="22" fill="#C83E2B" />
            {/* Bright red comb */}
            <path d="M28 -84 Q36 -108 46 -88 Q56 -108 62 -82 Z" fill="#E63946" />
            <polygon points="64,-68 88,-60 64,-52" fill="#F4C430" />
            <circle cx="52" cy="-68" r="3.5" fill="#1C1917" />
            {/* Bold crowing sound rays */}
            <line x1="98" y1="-72" x2="122" y2="-84" stroke="#F4C430" strokeWidth="5" strokeLinecap="round" />
            <line x1="102" y1="-58" x2="128" y2="-58" stroke="#F4C430" strokeWidth="5" strokeLinecap="round" />
            <line x1="98" y1="-44" x2="122" y2="-32" stroke="#F4C430" strokeWidth="5" strokeLinecap="round" />
          </g>
        </g>
      )}

      {plateId === 'herons-tortue' && (
        <g>
          <defs>
            <linearGradient id={g1} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F8D49D" />
              <stop offset="55%" stopColor="#F4A261" />
              <stop offset="100%" stopColor="#E76F51" />
            </linearGradient>
          </defs>
          <rect width="800" height="600" fill={`url(#${g1})`} />
          {/* Warm low sun & drying marsh horizon */}
          <circle cx="400" cy="430" r="110" fill="#FFF3C4" opacity="0.72" />
          <path d="M0 475 Q260 445 530 480 T800 465 L800 600 L0 600 Z" fill="#8C6239" />
          <path d="M0 530 Q300 500 580 535 T800 520 L800 600 L0 600 Z" fill="#5D4026" />
          {/* Marsh reeds */}
          {[75, 115, 670, 715, 750].map((rx, i) => (
            <g key={i}>
              <line x1={rx} y1="600" x2={rx + (i % 2 ? 12 : -10)} y2="415" stroke="#4A321F" strokeWidth="5" />
              <ellipse cx={rx + (i % 2 ? 10 : -8)} cy="445" rx="6" ry="20" fill="#3B2514" />
            </g>
          ))}
          {/* Two graceful herons carrying Boubou the turtle on a wooden stick across the sky */}
          <line x1="255" y1="252" x2="545" y2="252" stroke="#5C3D2E" strokeWidth="10" strokeLinecap="round" />
          {/* Left heron Schlick */}
          <g transform="translate(215, 225)">
            <path d="M-125 -60 Q-45 -115 15 -22 Q-45 12 -125 -60 Z" fill="#3D5A80" />
            <ellipse cx="0" cy="0" rx="44" ry="22" fill="#4E7399" />
            <path d="M35 -4 L62 24 L35 28 Z" fill="#F2CC8F" />
            <circle cx="32" cy="-6" r="14" fill="#F8FAFC" />
            <circle cx="36" cy="-8" r="2.6" fill="#1C1917" />
          </g>
          {/* Right heron Schlack */}
          <g transform="translate(585, 225) scale(-1, 1)">
            <path d="M-125 -60 Q-45 -115 15 -22 Q-45 12 -125 -60 Z" fill="#3D5A80" />
            <ellipse cx="0" cy="0" rx="44" ry="22" fill="#4E7399" />
            <path d="M35 -4 L62 24 L35 28 Z" fill="#F2CC8F" />
            <circle cx="32" cy="-6" r="14" fill="#F8FAFC" />
            <circle cx="36" cy="-8" r="2.6" fill="#1C1917" />
          </g>
          {/* Boubou the turtle hanging tightly in the middle */}
          <g transform="translate(400, 298)">
            <path d="M-54 12 C-54 -36 54 -36 54 12 Z" fill="#3A6B4C" stroke="#244732" strokeWidth="4" />
            <rect x="-48" y="10" width="96" height="16" rx="8" fill="#D4B483" />
            <circle cx="0" cy="-40" r="18" fill="#639A67" />
            <circle cx="-6" cy="-42" r="2.5" fill="#1C1917" />
            <circle cx="6" cy="-42" r="2.5" fill="#1C1917" />
          </g>
        </g>
      )}

      {plateId === 'arbre-voeux' && (
        <g>
          <defs>
            <linearGradient id={g1} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1B2845" />
              <stop offset="55%" stopColor="#3B5B8A" />
              <stop offset="100%" stopColor="#90B4CE" />
            </linearGradient>
            <radialGradient id={g2} cx="52%" cy="38%" r="42%">
              <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#FDE68A" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="800" height="600" fill={`url(#${g1})`} />
          <rect width="800" height="600" fill={`url(#${g2})`} />
          {/* Rolling hilltop & winding road */}
          <path d="M0 445 Q310 385 560 435 T800 420 L800 600 L0 600 Z" fill="#2D5A4C" />
          <path d="M120 600 Q260 515 395 450 Q435 450 475 460 Q365 535 280 600 Z" fill="#D9C5A0" opacity="0.72" />
          {/* Magnificent Wishing Tree */}
          <path d="M400 460 C395 380 398 310 412 245 M404 335 L305 255 M408 320 L520 245 M405 275 L345 195 M410 270 L475 195" stroke="#5C3D2E" strokeWidth="22" strokeLinecap="round" />
          <circle cx="410" cy="215" r="145" fill="#3B7A57" opacity="0.88" />
          <circle cx="315" cy="245" r="95" fill="#2E6648" opacity="0.86" />
          <circle cx="515" cy="240" r="98" fill="#2E6648" opacity="0.86" />
          {/* Hanging glowing golden wish ribbons & fireflies */}
          {[
            [300, 265, '#FDE68A'], [355, 225, '#F4A261'], [412, 185, '#FFF3B0'],
            [470, 230, '#E9C46A'], [530, 270, '#FDE68A'], [385, 280, '#F4D35E'],
          ].map(([wx, wy, col], i) => (
            <g key={i}>
              <line x1={Number(wx)} y1={Number(wy)} x2={Number(wx)} y2={Number(wy) + 48} stroke={String(col)} strokeWidth="4" strokeLinecap="round" />
              <circle cx={Number(wx)} cy={Number(wy) + 52} r="7" fill={String(col)} />
            </g>
          ))}
          {/* Young traveler Ti-Jean with knapsack looking up */}
          <g transform="translate(230, 490)">
            <circle cx="0" cy="-42" r="16" fill="#F2D0B6" />
            <path d="M-16 -52 Q0 -70 18 -50 Z" fill="#8C3B2B" />
            <path d="M-16 -24 L14 -24 L20 30 L-22 30 Z" fill="#264653" />
            <ellipse cx="-20" cy="-6" rx="12" ry="18" fill="#B5653E" />
          </g>
        </g>
      )}

      {plateId === 'bonnie-papillon' && (
        <g>
          <defs>
            <linearGradient id={g1} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#EAF4F4" />
              <stop offset="55%" stopColor="#FDF6E2" />
              <stop offset="100%" stopColor="#C2DFB6" />
            </linearGradient>
          </defs>
          <rect width="800" height="600" fill={`url(#${g1})`} />
          {/* Soft sunlit meadow hills */}
          <path d="M0 440 Q240 375 510 435 T800 405 L800 600 L0 600 Z" fill="#8AB88A" />
          <path d="M0 505 Q310 465 620 510 T800 490 L800 600 L0 600 Z" fill="#639A67" />
          {/* Wild Acadian lupines & daisies */}
          {[115, 165, 635, 685].map((lx, i) => (
            <g key={i}>
              <line x1={lx} y1="590" x2={lx} y2="395" stroke="#3D6B47" strokeWidth="6" />
              {[405, 428, 452, 476].map((ly, j) => (
                <ellipse key={j} cx={lx + (j % 2 ? 10 : -10)} cy={ly} rx="13" ry="9" fill={i % 2 ? '#8E7CC3' : '#C27BA0'} />
              ))}
            </g>
          ))}
          {/* Radiant Bonnie the Butterfly centered in sunlight */}
          <g transform="translate(400, 265) rotate(-8)">
            <circle cx="0" cy="0" r="145" fill="#FFF5CC" opacity="0.55" />
            {/* Upper wings */}
            <path d="M-8 -12 C-75 -135 -200 -95 -165 10 C-140 65 -45 45 -8 12 Z" fill="#F4A261" stroke="#5C3D2E" strokeWidth="4" />
            <path d="M8 -12 C75 -135 200 -95 165 10 C140 65 45 45 8 12 Z" fill="#F4A261" stroke="#5C3D2E" strokeWidth="4" />
            {/* Lower wings */}
            <path d="M-8 14 C-65 35 -125 115 -68 135 C-22 148 -8 82 -6 22 Z" fill="#E9C46A" stroke="#5C3D2E" strokeWidth="4" />
            <path d="M8 14 C65 35 125 115 68 135 C22 148 8 82 6 22 Z" fill="#E9C46A" stroke="#5C3D2E" strokeWidth="4" />
            {/* Wing jewel markings */}
            <circle cx="-105" cy="-26" r="22" fill="#2A9D8F" opacity="0.85" />
            <circle cx="105" cy="-26" r="22" fill="#2A9D8F" opacity="0.85" />
            <circle cx="-55" cy="82" r="14" fill="#E76F51" opacity="0.85" />
            <circle cx="55" cy="82" r="14" fill="#E76F51" opacity="0.85" />
            {/* Body & antennae */}
            <ellipse cx="0" cy="18" rx="11" ry="52" fill="#4A362B" />
            <path d="M-4 -34 Q-24 -76 -42 -68" fill="none" stroke="#4A362B" strokeWidth="4" strokeLinecap="round" />
            <path d="M4 -34 Q24 -76 42 -68" fill="none" stroke="#4A362B" strokeWidth="4" strokeLinecap="round" />
          </g>
        </g>
      )}

      {plateId === 'le-bossu' && (
        <g>
          <defs>
            <linearGradient id={g1} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2B4162" />
              <stop offset="50%" stopColor="#6E8CA0" />
              <stop offset="100%" stopColor="#D6E2E9" />
            </linearGradient>
          </defs>
          <rect width="800" height="600" fill={`url(#${g1})`} />
          {/* Gentle moonlit pine clearing & warm timber cottage */}
          <circle cx="215" cy="128" r="42" fill="#FDF8E4" opacity="0.92" />
          <path d="M0 375 Q240 330 500 375 T800 355 L800 600 L0 600 Z" fill="#3B5249" />
          {/* Cozy woodland cabin on left */}
          <rect x="85" y="295" width="150" height="105" fill="#6F4E37" />
          <polygon points="65,300 160,225 255,300" fill="#4A3425" />
          <rect x="138" y="330" width="42" height="36" rx="3" fill="#FDE68A" />
          {/* Quiet silver-blue woodland pond */}
          <ellipse cx="485" cy="485" rx="285" ry="95" fill="#4B7B93" />
          <ellipse cx="485" cy="485" rx="210" ry="62" fill="#6B9AB0" opacity="0.55" />
          {/* Graceful solitary white swan gliding across the pond */}
          <g transform="translate(495, 455)">
            <ellipse cx="0" cy="24" rx="82" ry="30" fill="#FFFDF9" />
            <path d="M-25 10 Q15 -22 65 14 Q20 34 -25 10 Z" fill="#F2EFE9" />
            <path d="M-55 12 C-72 -42 -42 -96 -14 -82 C-2 -76 -4 -58 -18 -56" fill="none" stroke="#FFFDF9" strokeWidth="18" strokeLinecap="round" />
            <circle cx="-18" cy="-76" r="13" fill="#FFFDF9" />
            <polygon points="-29,-78 -48,-72 -29,-67" fill="#E07A5F" />
            <circle cx="-22" cy="-78" r="2.2" fill="#1C1917" />
            <ellipse cx="0" cy="54" rx="74" ry="8" fill="#E6F2F5" opacity="0.55" />
          </g>
          {/* Waterlilies */}
          <ellipse cx="290" cy="510" rx="28" ry="10" fill="#52796F" />
          <circle cx="290" cy="505" r="7" fill="#F4C2C2" />
          <ellipse cx="675" cy="515" rx="30" ry="10" fill="#52796F" />
        </g>
      )}

      {plateId === 'pantin-gerald' && (
        <g>
          <defs>
            <linearGradient id={g1} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#263859" />
              <stop offset="55%" stopColor="#6B4F4F" />
              <stop offset="100%" stopColor="#D99B52" />
            </linearGradient>
            <radialGradient id={g2} cx="50%" cy="46%" r="48%">
              <stop offset="0%" stopColor="#FFE8A3" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#FFE8A3" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="800" height="600" fill={`url(#${g1})`} />
          <rect width="800" height="600" fill={`url(#${g2})`} />
          {/* Cozy Québec wooden porch railing & beams */}
          <rect x="0" y="0" width="800" height="68" fill="#543828" />
          <rect x="52" y="68" width="28" height="440" fill="#6E4A35" />
          <rect x="720" y="68" width="28" height="440" fill="#6E4A35" />
          <rect x="0" y="455" width="800" height="145" fill="#7D5238" />
          <rect x="0" y="445" width="800" height="22" fill="#9E6B47" />
          {/* Warm glowing porch lantern */}
          <line x1="400" y1="68" x2="400" y2="128" stroke="#3D281D" strokeWidth="5" />
          <rect x="378" y="128" width="44" height="58" rx="10" fill="#FDE68A" stroke="#543828" strokeWidth="5" />
          {/* Carved joyful wooden dancing puppets lined on Uncle Gérald's porch */}
          {[
            { x: 235, shirt: '#C85A3B', hat: '#264653', tilt: -8 },
            { x: 400, shirt: '#2A9D8F', hat: '#B5653E', tilt: 5 },
            { x: 565, shirt: '#E9B949', hat: '#7F3F23', tilt: -6 },
          ].map((p, i) => (
            <g key={i} transform={`translate(${p.x}, 355) rotate(${p.tilt})`}>
              {/* Marionette strings */}
              <line x1="-22" y1="-280" x2="-26" y2="-10" stroke="#F5E6CC" strokeWidth="1.5" opacity="0.6" />
              <line x1="22" y1="-280" x2="26" y2="-10" stroke="#F5E6CC" strokeWidth="1.5" opacity="0.6" />
              {/* Wooden body & articulated limbs */}
              <rect x="-24" y="-22" width="48" height="64" rx="10" fill={p.shirt} stroke="#4A2F20" strokeWidth="3" />
              <line x1="-24" y1="-10" x2="-52" y2="-32" stroke="#D9A875" strokeWidth="10" strokeLinecap="round" />
              <line x1="24" y1="-10" x2="52" y2="-28" stroke="#D9A875" strokeWidth="10" strokeLinecap="round" />
              <line x1="-12" y1="42" x2="-20" y2="86" stroke="#D9A875" strokeWidth="11" strokeLinecap="round" />
              <line x1="12" y1="42" x2="24" y2="82" stroke="#D9A875" strokeWidth="11" strokeLinecap="round" />
              <circle cx="0" cy="-48" r="22" fill="#F2D0A4" stroke="#4A2F20" strokeWidth="3" />
              <path d="M-24 -60 L24 -60 L0 -94 Z" fill={p.hat} />
              <circle cx="-7" cy="-50" r="2.6" fill="#1C1917" />
              <circle cx="7" cy="-50" r="2.6" fill="#1C1917" />
              <path d="M-8 -40 Q0 -32 8 -40" fill="none" stroke="#8C3B2B" strokeWidth="3" strokeLinecap="round" />
            </g>
          ))}
          {/* Whistling golden notes of Happiness floating through the air */}
          <path d="M135 235 Q255 185 355 225 T655 195" fill="none" stroke="#FDE68A" strokeWidth="3.5" strokeDasharray="8 8" opacity="0.75" />
          {[
            [175, 212], [315, 192], [495, 198], [635, 178],
          ].map(([nx, ny], i) => (
            <g key={i} transform={`translate(${nx}, ${ny})`}>
              <circle cx="0" cy="0" r="7" fill="#FDE68A" />
              <line x1="6" y1="0" x2="6" y2="-24" stroke="#FDE68A" strokeWidth="3.5" />
              <line x1="6" y1="-24" x2="18" y2="-18" stroke="#FDE68A" strokeWidth="3.5" />
            </g>
          ))}
        </g>
      )}

      {plateId === 'arbre-sagesse' && (
        <g>
          <defs>
            <linearGradient id={g1} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#DCECE5" />
              <stop offset="55%" stopColor="#F8EDD6" />
              <stop offset="100%" stopColor="#C4D4A7" />
            </linearGradient>
          </defs>
          <rect width="800" height="600" fill={`url(#${g1})`} />
          {/* Soft woodland clearing hills */}
          <path d="M0 445 Q260 390 520 435 T800 415 L800 600 L0 600 Z" fill="#89A874" />
          <path d="M0 510 Q320 470 610 515 T800 495 L800 600 L0 600 Z" fill="#6B8E58" />
          {/* Grand whispering maple/oak tree of wisdom */}
          <path d="M352 295 C358 380 342 460 308 515 L492 515 C458 460 442 380 448 295 Z" fill="#7D5436" />
          <circle cx="400" cy="205" r="145" fill="#5D8755" />
          <circle cx="275" cy="245" r="95" fill="#739B63" />
          <circle cx="525" cy="245" r="95" fill="#4D7547" />
          <circle cx="345" cy="145" r="80" fill="#88AE72" opacity="0.85" />
          {/* Whispering golden leaves floating down with gentle breeze arcs */}
          <path d="M180 280 Q280 245 360 285 M455 280 Q545 245 640 280" fill="none" stroke="#FFF6D6" strokeWidth="3.5" strokeDasharray="7 8" opacity="0.8" />
          {[
            [225, 298, -18, '#E9B949'], [290, 345, 22, '#D97B48'], [515, 330, -25, '#E9B949'],
            [590, 295, 16, '#F4C95D'], [460, 385, -10, '#D97B48'],
          ].map(([lx, ly, rot, fill], i) => (
            <ellipse key={i} cx={Number(lx)} cy={Number(ly)} rx="16" ry="8" fill={String(fill)} transform={`rotate(${rot} ${lx} ${ly})`} />
          ))}
          {/* Woodcutter's cap & resting axe tucked peacefully by the roots */}
          <g transform="translate(465, 485)">
            <rect x="0" y="18" width="95" height="10" rx="5" fill="#9C6B3E" transform="rotate(-10)" />
            <path d="M80 2 L106 -6 L102 22 L78 16 Z" fill="#8D99AE" />
          </g>
          <path d="M275 495 Q315 462 355 495 Z" fill="#C94C3B" />
        </g>
      )}

      {plateId === 'lion-singe' && (
        <g>
          <defs>
            <linearGradient id={g1} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#B83B24" />
              <stop offset="32%" stopColor="#E97B35" />
              <stop offset="68%" stopColor="#F9C75E" />
              <stop offset="100%" stopColor="#D67C32" />
            </linearGradient>
            <radialGradient id={g2} cx="68%" cy="28%" r="42%">
              <stop offset="0%" stopColor="#FFF8D6" stopOpacity="0.98" />
              <stop offset="38%" stopColor="#FFE082" stopOpacity="0.82" />
              <stop offset="100%" stopColor="#E97B35" stopOpacity="0" />
            </radialGradient>
            <linearGradient id={g3} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#B25826" />
              <stop offset="100%" stopColor="#6D2F14" />
            </linearGradient>
          </defs>
          {/* Glowing golden-hour savanna sky */}
          <rect width="800" height="600" fill={`url(#${g1})`} />
          <rect width="800" height="600" fill={`url(#${g2})`} />

          {/* Sweeping warm twilight clouds */}
          <path d="M40 95 Q130 68 235 90 Q310 72 390 102 Q265 118 145 112 Z" fill="#FDE1A0" opacity="0.32" />
          <path d="M460 66 Q565 44 690 72 Q750 65 800 84 L800 106 Q650 100 500 94 Z" fill="#FFF1C2" opacity="0.28" />

          {/* Radiant low African sun */}
          <circle cx="565" cy="175" r="96" fill="#FFE8A3" opacity="0.32" />
          <circle cx="565" cy="175" r="64" fill="#FFF7D4" opacity="0.95" />

          {/* Soaring savanna birds */}
          <g fill="none" stroke="#6E2E14" strokeWidth="2.6" strokeLinecap="round" opacity="0.72">
            <path d="M465 128 Q474 119 483 128 Q492 119 501 128" />
            <path d="M512 108 Q519 101 526 108 Q533 101 540 108" />
            <path d="M635 136 Q642 130 649 136 Q656 130 663 136" />
          </g>

          {/* Iconic sandstone kopje / savanna rock promontory in the distance */}
          <path d="M430 355 L525 268 L630 236 L678 242 L612 292 L715 352 Z" fill="#9E4520" opacity="0.88" />
          <path d="M525 268 L630 236 L678 242 L582 276 Z" fill="#C96930" opacity="0.72" />

          {/* Distant umbrella acacia silhouettes */}
          <g fill="#7C3418" opacity="0.82">
            <rect x="688" y="294" width="6" height="58" rx="2" />
            <path d="M645 298 Q691 274 738 298 Q712 306 668 304 Z" />
            <rect x="424" y="318" width="5" height="44" rx="2" />
            <path d="M390 322 Q426 304 462 322 Z" />
          </g>

          {/* Rolling golden savanna plains */}
          <path d="M0 365 Q190 324 415 356 T800 342 L800 600 L0 600 Z" fill="#C86A2B" />
          <path d="M0 418 Q250 378 515 414 T800 392 L800 600 L0 600 Z" fill={`url(#${g3})`} />

          {/* Foreground savanna grass silhouettes */}
          <g stroke="#4E210F" strokeWidth="3.2" strokeLinecap="round" fill="none" opacity="0.78">
            <path d="M42 595 Q52 548 68 525" />
            <path d="M58 595 Q62 552 50 530" />
            <path d="M74 595 Q85 556 96 538" />
            <path d="M722 595 Q710 546 694 522" />
            <path d="M740 595 Q746 550 760 526" />
            <path d="M758 595 Q772 560 784 542" />
          </g>

          {/* Deep earthen pit with terraced sunlit rim */}
          <ellipse cx="495" cy="505" rx="185" ry="62" fill="#8C3E1C" />
          <ellipse cx="495" cy="512" rx="164" ry="52" fill="#2F140A" />
          <path d="M332 512 Q495 456 658 512" fill="none" stroke="#E08B42" strokeWidth="4" opacity="0.55" />

          {/* Expressive golden-maned lion peeking up from the pit */}
          <g transform="translate(495, 472)">
            {/* Flowing sculpted russet-amber mane */}
            <path
              d="M-66 28 C-78 -10 -58 -58 -22 -64 C-6 -76 16 -76 32 -62 C68 -54 82 -6 66 30 C44 48 -42 50 -66 28 Z"
              fill="#8D3B16"
            />
            <path
              d="M-54 24 C-64 -6 -46 -46 -18 -52 C-2 -62 16 -62 28 -50 C54 -44 64 -4 52 24 Z"
              fill="#B9541F"
            />
            {/* Rounded lion ears */}
            <circle cx="-38" cy="-36" r="14" fill="#E39D3E" stroke="#7A3414" strokeWidth="3" />
            <circle cx="-38" cy="-36" r="7" fill="#9E4820" />
            <circle cx="38" cy="-36" r="14" fill="#E39D3E" stroke="#7A3414" strokeWidth="3" />
            <circle cx="38" cy="-36" r="7" fill="#9E4820" />
            {/* Warm golden animated face & brow */}
            <ellipse cx="0" cy="-2" rx="42" ry="38" fill="#F2B44F" />
            <ellipse cx="0" cy="14" rx="24" ry="18" fill="#FCE0A2" />
            {/* Expressive pleading eyes looking upward toward the monkey */}
            <ellipse cx="-16" cy="-10" rx="8.5" ry="10" fill="#FFFDF5" />
            <ellipse cx="16" cy="-10" rx="8.5" ry="10" fill="#FFFDF5" />
            <circle cx="-18" cy="-13" r="4.8" fill="#4A2511" />
            <circle cx="14" cy="-13" r="4.8" fill="#4A2511" />
            <circle cx="-19.5" cy="-15" r="1.8" fill="#FFFFFF" />
            <circle cx="12.5" cy="-15" r="1.8" fill="#FFFFFF" />
            <path d="M-27 -22 Q-16 -28 -6 -21" fill="none" stroke="#6E2E14" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M6 -21 Q16 -28 27 -22" fill="none" stroke="#6E2E14" strokeWidth="3.2" strokeLinecap="round" />
            {/* Broad feline nose & gentle muzzle */}
            <path d="M-11 4 Q0 -1 11 4 L0 15 Z" fill="#7D331B" />
            <path d="M0 15 L0 21 M-11 22 Q0 28 11 22" fill="none" stroke="#5A2210" strokeWidth="2.8" strokeLinecap="round" />
            {/* Paws resting on the rim of the pit */}
            <ellipse cx="-82" cy="40" rx="22" ry="13" fill="#E9A744" stroke="#6E2E14" strokeWidth="2.5" />
            <ellipse cx="82" cy="40" rx="22" ry="13" fill="#E9A744" stroke="#6E2E14" strokeWidth="2.5" />
          </g>

          {/* Gnarled foreground umbrella acacia tree & overhanging branch */}
          <path d="M0 245 Q135 200 265 215 Q340 224 388 260" fill="none" stroke="#3D1C10" strokeWidth="24" strokeLinecap="round" />
          <path d="M0 245 Q135 200 265 215 Q340 224 388 260" fill="none" stroke="#69341D" strokeWidth="10" strokeLinecap="round" opacity="0.6" />
          <path d="M125 210 Q180 148 258 145" fill="none" stroke="#3D1C10" strokeWidth="12" strokeLinecap="round" />
          <ellipse cx="148" cy="142" rx="145" ry="44" fill="#3B5B2A" />
          <ellipse cx="268" cy="176" rx="108" ry="34" fill="#4E7334" />
          <ellipse cx="122" cy="130" rx="95" ry="22" fill="#7CA046" opacity="0.45" />

          {/* Clever, lively savanna monkey perched on the branch holding a leafy vine */}
          <g transform="translate(304, 214)">
            {/* Curled animated tail */}
            <path d="M-24 22 C-72 28 -95 -8 -66 -28 C-48 -40 -30 -24 -42 -12" fill="none" stroke="#6B3C1E" strokeWidth="8.5" strokeLinecap="round" />
            {/* Body & legs perched on the branch */}
            <ellipse cx="-6" cy="28" rx="22" ry="26" fill="#7D4927" />
            <ellipse cx="-2" cy="30" rx="13" ry="18" fill="#D8A779" />
            {/* Reaching arm holding the braided vine */}
            <path d="M10 18 Q36 28 46 50" fill="none" stroke="#7D4927" strokeWidth="11" strokeLinecap="round" />
            {/* Head & ears */}
            <circle cx="-20" cy="-10" r="11" fill="#7D4927" />
            <circle cx="-20" cy="-10" r="6" fill="#E3B68B" />
            <circle cx="22" cy="-12" r="11" fill="#7D4927" />
            <circle cx="22" cy="-12" r="6" fill="#E3B68B" />
            <circle cx="2" cy="-8" r="24" fill="#7D4927" />
            <ellipse cx="6" cy="-4" rx="18" ry="16" fill="#E8BA8E" />
            {/* Expressive witty eyes looking down at the lion */}
            <ellipse cx="0" cy="-10" rx="5.2" ry="6.2" fill="#FFFDF5" />
            <ellipse cx="14" cy="-10" rx="5.2" ry="6.2" fill="#FFFDF5" />
            <circle cx="2" cy="-8.5" r="2.8" fill="#1C1917" />
            <circle cx="16" cy="-8.5" r="2.8" fill="#1C1917" />
            <circle cx="1" cy="-10" r="1" fill="#FFFFFF" />
            <circle cx="15" cy="-10" r="1" fill="#FFFFFF" />
            {/* Warm knowing smile */}
            <path d="M-2 3 Q8 11 18 3" fill="none" stroke="#4D2814" strokeWidth="2.8" strokeLinecap="round" />
            {/* Long sturdy leafy vine hanging down toward the lion */}
            <path d="M46 50 Q88 122 108 215" fill="none" stroke="#5E8C3B" strokeWidth="7" strokeLinecap="round" />
            <path d="M46 50 Q88 122 108 215" fill="none" stroke="#9AC661" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="10 14" />
            <ellipse cx="78" cy="108" rx="10" ry="5" transform="rotate(-25 78 108)" fill="#6C9E42" />
            <ellipse cx="95" cy="158" rx="10" ry="5" transform="rotate(20 95 158)" fill="#6C9E42" />
          </g>
        </g>
      )}

      {plateId === 'soupe-cailloux' && (
        <g>
          <defs>
            <linearGradient id={g1} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2A4C6B" />
              <stop offset="52%" stopColor="#6597B0" />
              <stop offset="100%" stopColor="#E6D2B5" />
            </linearGradient>
          </defs>
          <rect width="800" height="600" fill={`url(#${g1})`} />
          {/* Distant ocean horizon & coastal hillside */}
          <rect x="0" y="255" width="800" height="105" fill="#3D7A99" />
          <path d="M0 345 Q240 305 500 345 T800 320 L800 600 L0 600 Z" fill="#C49A6C" />
          {/* Steaming cast-iron cauldron in warm firelight */}
          <circle cx="400" cy="410" r="165" fill="#FDE68A" opacity="0.24" />
          <g transform="translate(400, 415)">
            {/* Campfire flames */}
            <path d="M-58 92 Q-25 40 0 88 Q28 35 60 92 Z" fill="#E76F51" />
            <path d="M-32 92 Q0 54 32 92 Z" fill="#F4C95D" />
            {/* Cast iron pot */}
            <path d="M-112 -22 C-118 68 -75 96 0 96 C75 96 118 68 112 -22 Z" fill="#2E343B" stroke="#181C20" strokeWidth="4" />
            <ellipse cx="0" cy="-22" rx="112" ry="26" fill="#E59A3C" stroke="#181C20" strokeWidth="4" />
            {/* Three smooth river stones & carrots/herbs floating in golden broth */}
            <ellipse cx="-38" cy="-20" rx="22" ry="12" fill="#8D99AE" stroke="#4A5568" strokeWidth="2.5" />
            <ellipse cx="6" cy="-14" rx="20" ry="11" fill="#A0AEC0" stroke="#4A5568" strokeWidth="2.5" />
            <ellipse cx="44" cy="-24" rx="19" ry="11" fill="#718096" stroke="#4A5568" strokeWidth="2.5" />
            <circle cx="-68" cy="-16" r="8" fill="#E76F51" />
            <circle cx="70" cy="-15" r="8" fill="#69A85B" />
            {/* Rising fragrant steam curls */}
            <path d="M-48 -60 Q-64 -105 -42 -148 M0 -68 Q18 -118 -4 -165 M50 -58 Q68 -104 46 -145" fill="none" stroke="#FFF8E8" strokeWidth="5" strokeLinecap="round" opacity="0.72" />
          </g>
          {/* Ti-Jean's red checkered traveler bundle on left */}
          <g transform="translate(155, 455)">
            <line x1="-55" y1="35" x2="75" y2="-35" stroke="#6E472B" strokeWidth="8" strokeLinecap="round" />
            <circle cx="38" cy="6" r="32" fill="#C94A38" stroke="#5A2018" strokeWidth="3" />
          </g>
        </g>
      )}

      {plateId === 'boite-magique' && (
        <g>
          <defs>
            <linearGradient id={g1} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1B364C" />
              <stop offset="58%" stopColor="#326478" />
              <stop offset="100%" stopColor="#658E7A" />
            </linearGradient>
            <radialGradient id={g2} cx="50%" cy="56%" r="42%">
              <stop offset="0%" stopColor="#FCE79C" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#1B364C" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="800" height="600" fill={`url(#${g1})`} />
          <rect width="800" height="600" fill={`url(#${g2})`} />
          {/* Starry Mi'kmaw pine forest silhouette */}
          {[
            [110, 105], [220, 82], [350, 74], [510, 88], [645, 110], [700, 175],
          ].map(([sx, sy], i) => (
            <circle key={i} cx={sx} cy={sy} r={i % 2 === 0 ? 3.5 : 2.5} fill="#FEF3C7" />
          ))}
          {/* Mi'kmaw eight-pointed star motif glowing behind the birchbark box */}
          <g transform="translate(400, 210)" fill="#FCE79C" opacity="0.82">
            <polygon points="0,-58 14,-14 58,0 14,14 0,58 -14,14 -58,0 -14,-14" />
            <polygon points="0,-58 14,-14 58,0 14,14 0,58 -14,14 -58,0 -14,-14" transform="rotate(45)" opacity="0.65" />
          </g>
          {/* Forest floor */}
          <path d="M0 430 Q260 390 540 430 T800 410 L800 600 L0 600 Z" fill="#2A4D44" />
          {/* Decorated birchbark magic box emitting golden light */}
          <g transform="translate(278, 340)">
            <rect x="0" y="34" width="244" height="132" rx="10" fill="#E8D7B8" stroke="#593E28" strokeWidth="4" />
            <path d="M-8 34 L252 34 L232 -6 L12 -6 Z" fill="#F4E7CE" stroke="#593E28" strokeWidth="4" strokeLinejoin="round" />
            {/* Porcupine-quillwork geometric band */}
            <path d="M18 100 L48 74 L78 100 L108 74 L138 100 L168 74 L198 100 L226 74" fill="none" stroke="#B63E32" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="122" cy="134" r="12" fill="#2E7D87" />
            <circle cx="62" cy="134" r="8" fill="#D98B32" />
            <circle cx="182" cy="134" r="8" fill="#D98B32" />
          </g>
        </g>
      )}

      {plateId === 'trois-fees' && (
        <g>
          <defs>
            <linearGradient id={g1} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2F3B69" />
              <stop offset="56%" stopColor="#6A6496" />
              <stop offset="100%" stopColor="#E6C6C8" />
            </linearGradient>
          </defs>
          <rect width="800" height="600" fill={`url(#${g1})`} />
          {/* Three luminous fairy lights dancing above */}
          {[
            [235, 175, '#FCE79C'], [400, 125, '#A7F3D0'], [565, 175, '#FBCFE8'],
          ].map(([fx, fy, col], i) => (
            <g key={i} transform={`translate(${fx}, ${fy})`}>
              <circle cx="0" cy="0" r="46" fill={String(col)} opacity="0.26" />
              <ellipse cx="-18" cy="-8" rx="18" ry="9" fill="#FFFFFF" opacity="0.72" transform="rotate(-24 -18 -8)" />
              <ellipse cx="18" cy="-8" rx="18" ry="9" fill="#FFFFFF" opacity="0.72" transform="rotate(24 18 -8)" />
              <circle cx="0" cy="0" r="11" fill={String(col)} />
            </g>
          ))}
          {/* Cozy woven magical blanket undulating along the bottom */}
          <path d="M0 448 Q200 412 400 448 T800 442 L800 600 L0 600 Z" fill="#C96472" />
          <path d="M0 488 Q200 452 400 488 T800 482" fill="none" stroke="#F8E1A6" strokeWidth="6" strokeDasharray="14 10" />
          <path d="M0 532 Q200 496 400 532 T800 526" fill="none" stroke="#A7D8DE" strokeWidth="6" strokeDasharray="14 10" />
          {/* Golden-rose ball of yarn & crossed wooden knitting needles */}
          <g transform="translate(400, 355)">
            <line x1="-145" y1="88" x2="145" y2="-72" stroke="#D9A86C" strokeWidth="10" strokeLinecap="round" />
            <circle cx="148" cy="-74" r="12" fill="#E76F51" />
            <line x1="-145" y1="-72" x2="145" y2="88" stroke="#C58E4E" strokeWidth="10" strokeLinecap="round" />
            <circle cx="-148" cy="-74" r="12" fill="#E76F51" />
            <circle cx="0" cy="8" r="78" fill="#E88D8D" stroke="#7A3238" strokeWidth="4" />
            <path d="M-58 -36 Q0 -12 58 -36 M-72 6 Q0 32 72 6 M-54 48 Q0 68 54 48 M-36 -60 Q-12 8 -36 74 M24 -66 Q46 8 24 76" fill="none" stroke="#FBE2E2" strokeWidth="4" strokeLinecap="round" />
          </g>
        </g>
      )}

      {/* Subtle watercolor paper grain overlay & warm ivory mat border */}
      <rect width="800" height="600" fill="transparent" filter={`url(#${tex})`} pointerEvents="none" />
      <rect
        x="14"
        y="14"
        width="772"
        height="572"
        rx="10"
        fill="none"
        stroke="#F9F7F2"
        strokeWidth="28"
        opacity="0.9"
      />
    </svg>
  );
}

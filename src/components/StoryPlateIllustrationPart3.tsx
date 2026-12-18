export type Part3PlateId =
  | 'sapin-vent'
  | 'sapin-refus'
  | 'sapin-abri'
  | 'sapin-hiver'
  | 'ciel-bas'
  | 'ciel-conseil'
  | 'ciel-poussee'
  | 'ciel-etoiles'
  | 'souris-tribu'
  | 'souris-chat'
  | 'souris-ruse'
  | 'souris-fete'
  | 'moufette-mamie'
  | 'moufette-sentier'
  | 'moufette-nature'
  | 'moufette-retour'
  | 'secrets-grenouille'
  | 'secrets-poisson'
  | 'secrets-arcenciel'
  | 'secrets-sourires'
  | 'simbi-riviere'
  | 'simbi-clef'
  | 'simbi-secheresse'
  | 'simbi-partage'
  | 'haches-chute'
  | 'haches-or'
  | 'haches-argent'
  | 'haches-verite'
  | 'castor-chantier'
  | 'castor-orage'
  | 'castor-tristesse'
  | 'castor-rebatir';

interface StoryPlateIllustrationPart3Props {
  plateId: Part3PlateId;
  alt: string;
  className?: string;
}

interface ScenePalette {
  skyTop: string;
  skyBottom: string;
  hillBack: string;
  hillFront: string;
  ground: string;
  accent: string;
  glow: string;
  night?: boolean;
}

const SCENE_PALETTES: Record<Part3PlateId, ScenePalette> = {
  'sapin-vent': { skyTop: '#BBD0DF', skyBottom: '#EAE4D8', hillBack: '#94AAB9', hillFront: '#C8D6DE', ground: '#F2F0EA', accent: '#C8533B', glow: '#F7D794' },
  'sapin-refus': { skyTop: '#6A839E', skyBottom: '#C7D3DC', hillBack: '#5D7083', hillFront: '#9EB1BE', ground: '#EAE8E2', accent: '#6B4E37', glow: '#E6CFA2' },
  'sapin-abri': { skyTop: '#243B55', skyBottom: '#5A7994', hillBack: '#2D4A43', hillFront: '#3B6655', ground: '#ECEAE3', accent: '#D1593F', glow: '#F6D78E', night: true },
  'sapin-hiver': { skyTop: '#162840', skyBottom: '#355473', hillBack: '#284560', hillFront: '#53738E', ground: '#F3F1EB', accent: '#2E6A4E', glow: '#FCE4A2', night: true },

  'ciel-bas': { skyTop: '#6A8CAF', skyBottom: '#B5C8D8', hillBack: '#C99E68', hillFront: '#B78149', ground: '#9B6535', accent: '#E8D9BE', glow: '#F4DFB4' },
  'ciel-conseil': { skyTop: '#8FB9D4', skyBottom: '#F5E4C3', hillBack: '#D6A665', hillFront: '#C28B49', ground: '#A66F37', accent: '#1E3A5F', glow: '#FBE3A5' },
  'ciel-poussee': { skyTop: '#3C6D9B', skyBottom: '#F1C97D', hillBack: '#CC9250', hillFront: '#AD7037', ground: '#8F5729', accent: '#E8B84B', glow: '#FFF0C2' },
  'ciel-etoiles': { skyTop: '#142642', skyBottom: '#385C8A', hillBack: '#2F4663', hillFront: '#465D78', ground: '#2C3D52', accent: '#F7D677', glow: '#FFF2BF', night: true },

  'souris-tribu': { skyTop: '#F4E8D4', skyBottom: '#E7D5B9', hillBack: '#D8C2A2', hillFront: '#C5AA84', ground: '#B08F67', accent: '#486C8C', glow: '#FFF4DC' },
  'souris-chat': { skyTop: '#2F3647', skyBottom: '#59637A', hillBack: '#464E61', hillFront: '#6E6359', ground: '#8A7763', accent: '#F2C14E', glow: '#FBE19A', night: true },
  'souris-ruse': { skyTop: '#EBDCCB', skyBottom: '#D6BE9E', hillBack: '#B89B78', hillFront: '#9F805D', ground: '#856746', accent: '#5D7A63', glow: '#F9E6C0' },
  'souris-fete': { skyTop: '#1D2F4A', skyBottom: '#435C7A', hillBack: '#5C4B3B', hillFront: '#7D6750', ground: '#A2886B', accent: '#F6D587', glow: '#FFEAB3', night: true },

  'moufette-mamie': { skyTop: '#D9A86C', skyBottom: '#F6E5C6', hillBack: '#A77D4E', hillFront: '#7C623D', ground: '#624D30', accent: '#23201E', glow: '#FBE7BA' },
  'moufette-sentier': { skyTop: '#9EC1CF', skyBottom: '#F2DFB8', hillBack: '#B78C4F', hillFront: '#886F3F', ground: '#C8A775', accent: '#D88D3E', glow: '#FCE7B2' },
  'moufette-nature': { skyTop: '#3E6557', skyBottom: '#E9CE8B', hillBack: '#587E62', hillFront: '#3E614A', ground: '#2F4C3A', accent: '#F6D36B', glow: '#FFF3C4' },
  'moufette-retour': { skyTop: '#A4C8D4', skyBottom: '#F4E3C1', hillBack: '#8EA274', hillFront: '#6C8456', ground: '#586E45', accent: '#D27D3B', glow: '#FBEAB8' },

  'secrets-grenouille': { skyTop: '#8BC0C8', skyBottom: '#DCEEE4', hillBack: '#4D8071', hillFront: '#386A5B', ground: '#2A5952', accent: '#79B86B', glow: '#E6F7D8' },
  'secrets-poisson': { skyTop: '#5FA2B8', skyBottom: '#C7E8EC', hillBack: '#3C7A8C', hillFront: '#2A6378', ground: '#1E4F66', accent: '#E8F3F5', glow: '#D5F4FA' },
  'secrets-arcenciel': { skyTop: '#6C9FC4', skyBottom: '#F3E5C8', hillBack: '#4C7A64', hillFront: '#39634F', ground: '#2B4C3D', accent: '#E46A4F', glow: '#FFF2C6' },
  'secrets-sourires': { skyTop: '#1F3A56', skyBottom: '#4E7A96', hillBack: '#325A55', hillFront: '#254743', ground: '#1E3835', accent: '#F2C14E', glow: '#FFEAB0', night: true },

  'simbi-riviere': { skyTop: '#6DB6C4', skyBottom: '#E5F2DF', hillBack: '#488A6B', hillFront: '#367357', ground: '#2C8EA0', accent: '#E57A44', glow: '#F8E6A4' },
  'simbi-clef': { skyTop: '#1A304A', skyBottom: '#3B637A', hillBack: '#264D4F', hillFront: '#1E3E40', ground: '#25393B', accent: '#F4C852', glow: '#FFE79A', night: true },
  'simbi-secheresse': { skyTop: '#D99E62', skyBottom: '#F4DEC0', hillBack: '#B8895A', hillFront: '#9F744A', ground: '#C4A47D', accent: '#7E6549', glow: '#FDE8BA' },
  'simbi-partage': { skyTop: '#56A4B8', skyBottom: '#DFF3E8', hillBack: '#3D8268', hillFront: '#2D6C58', ground: '#268CA0', accent: '#F5C954', glow: '#FFF3C4' },

  'haches-chute': { skyTop: '#7EA8BE', skyBottom: '#DCE9EE', hillBack: '#3A747D', hillFront: '#295F69', ground: '#1E4D57', accent: '#8E6240', glow: '#E6F5F7' },
  'haches-or': { skyTop: '#3D7888', skyBottom: '#EBD7A7', hillBack: '#2B626E', hillFront: '#1F4F5A', ground: '#163D47', accent: '#F3C144', glow: '#FFF0B3' },
  'haches-argent': { skyTop: '#4A738C', skyBottom: '#D6E4EC', hillBack: '#2D586B', hillFront: '#214757', ground: '#193845', accent: '#DCE6EC', glow: '#F0F8FC' },
  'haches-verite': { skyTop: '#5F93AA', skyBottom: '#F5DFB3', hillBack: '#3C7582', hillFront: '#2E626F', ground: '#8F6543', accent: '#F2C047', glow: '#FFF1BD' },

  'castor-chantier': { skyTop: '#89ACC4', skyBottom: '#E6DFC8', hillBack: '#5D7D63', hillFront: '#46674E', ground: '#3B6D80', accent: '#8C5B38', glow: '#F7E7BD' },
  'castor-orage': { skyTop: '#243447', skyBottom: '#51677A', hillBack: '#314452', hillFront: '#253945', ground: '#244A5E', accent: '#F7D774', glow: '#FCE9A6', night: true },
  'castor-tristesse': { skyTop: '#6C8499', skyBottom: '#DFD7C4', hillBack: '#586F66', hillFront: '#496154', ground: '#3C697A', accent: '#8E5B37', glow: '#FAE5AD' },
  'castor-rebatir': { skyTop: '#6EA8C8', skyBottom: '#F5E5BD', hillBack: '#5B8862', hillFront: '#44724E', ground: '#327A94', accent: '#94613B', glow: '#FFF1B8' },
};

function renderSceneMotif(plateId: Part3PlateId, p: ScenePalette) {
  switch (plateId) {
    case 'sapin-vent':
      return (
        <g>
          {/* Birch & maple trunks */}
          <rect x="135" y="120" width="38" height="330" rx="14" fill="#EFECE4" stroke="#8C8377" strokeWidth="3" />
          <path d="M142 180H165M140 245H160M145 310H168" stroke="#8C8377" strokeWidth="3" strokeLinecap="round" />
          <rect x="595" y="105" width="52" height="345" rx="18" fill="#7D5A3F" />
          <circle cx="620" cy="140" r="110" fill="#D58A3E" fillOpacity="0.82" />
          <circle cx="555" cy="175" r="72" fill="#E3A94D" fillOpacity="0.82" />
          {/* Wind swirls */}
          <path d="M90 220C210 190 310 240 440 205C510 185 570 215 650 195" stroke="#FFFFFF" strokeWidth="4" strokeOpacity="0.65" strokeLinecap="round" fill="none" />
          <path d="M160 280C260 255 360 295 495 268" stroke="#FFFFFF" strokeWidth="3" strokeOpacity="0.5" strokeLinecap="round" fill="none" />
          {/* Little robin on snow */}
          <g transform="translate(365, 420)">
            <ellipse cx="32" cy="30" rx="34" ry="24" fill="#6F5645" />
            <ellipse cx="18" cy="34" rx="18" ry="16" fill="#D4573B" />
            <circle cx="14" cy="18" r="16" fill="#6F5645" />
            <circle cx="10" cy="16" r="2.6" fill="#1C1917" />
            <polygon points="-2,18 -14,22 -2,25" fill="#E4A93F" />
            <path d="M58 26L80 18L76 34Z" fill="#5A4334" />
          </g>
        </g>
      );

    case 'sapin-refus':
      return (
        <g>
          {/* Mighty proud oak */}
          <path d="M460 470C465 360 470 280 480 210H575C585 280 595 365 615 470Z" fill="#5C402B" />
          <circle cx="525" cy="150" r="150" fill="#6A5138" />
          <circle cx="425" cy="195" r="95" fill="#7D6043" />
          <circle cx="630" cy="195" r="98" fill="#543D29" />
          {/* Falling acorns & leaves */}
          <ellipse cx="430" cy="340" rx="8" ry="11" fill="#8D5F34" />
          <ellipse cx="640" cy="355" rx="8" ry="11" fill="#8D5F34" />
          {/* Shivering little robin below */}
          <g transform="translate(220, 430)">
            <ellipse cx="28" cy="26" rx="28" ry="20" fill="#6D5444" />
            <ellipse cx="40" cy="30" rx="15" ry="14" fill="#D4573B" />
            <circle cx="44" cy="16" r="14" fill="#6D5444" />
            <circle cx="48" cy="14" r="2.4" fill="#1C1917" />
            <polygon points="58,15 69,19 58,22" fill="#E4A93F" />
          </g>
        </g>
      );

    case 'sapin-abri':
      return (
        <g>
          {/* Warm lantern glow behind little fir */}
          <circle cx="400" cy="335" r="165" fill={p.glow} fillOpacity="0.22" />
          {/* Little green fir tree */}
          <rect x="382" y="425" width="36" height="65" rx="8" fill="#6B4A31" />
          <polygon points="400,115 280,275 520,275" fill="#2A6247" />
          <polygon points="400,195 250,365 550,365" fill="#23573E" />
          <polygon points="400,270 220,445 580,445" fill="#1E4B35" />
          {/* Warm cozy robin nestled inside branches */}
          <g transform="translate(362, 322)">
            <circle cx="38" cy="26" r="34" fill="#FCE5A2" fillOpacity="0.32" />
            <ellipse cx="38" cy="30" rx="26" ry="20" fill="#6F5645" />
            <ellipse cx="28" cy="33" rx="14" ry="13" fill="#D85B3E" />
            <circle cx="24" cy="20" r="13" fill="#6F5645" />
            <circle cx="21" cy="18" r="2.2" fill="#1C1917" />
            <polygon points="11,20 2,23 11,26" fill="#F0B543" />
          </g>
        </g>
      );

    case 'sapin-hiver':
      return (
        <g>
          {/* Bare snowy winter trees on sides */}
          <path d="M145 460V210M145 290L95 245M145 265L195 220" stroke="#7A8EA0" strokeWidth="10" strokeLinecap="round" />
          <path d="M655 460V200M655 280L600 235M655 255L705 215" stroke="#7A8EA0" strokeWidth="10" strokeLinecap="round" />
          {/* Radiant emerald fir tree in center */}
          <circle cx="400" cy="295" r="190" fill="#FCE4A2" fillOpacity="0.18" />
          <rect x="382" y="425" width="36" height="62" rx="8" fill="#6A482F" />
          <polygon points="400,105 285,265 515,265" fill="#2D7854" />
          <polygon points="400,185 255,355 545,355" fill="#256B49" />
          <polygon points="400,265 225,440 575,440" fill="#1E5D3E" />
          {/* Bright winter star above */}
          <path d="M400 54L409 78L434 80L414 96L421 120L400 105L379 120L386 96L366 80L391 78Z" fill="#FCE292" />
        </g>
      );

    case 'ciel-bas':
      return (
        <g>
          {/* Very low puffy clouds */}
          <g fill="#F4F1EA" fillOpacity="0.92">
            <circle cx="150" cy="220" r="85" />
            <circle cx="290" cy="235" r="95" />
            <circle cx="445" cy="225" r="100" />
            <circle cx="600" cy="235" r="90" />
            <circle cx="715" cy="220" r="80" />
          </g>
          {/* Warm village huts crouching underneath */}
          <g>
            <rect x="145" y="370" width="120" height="90" rx="8" fill="#D9B789" />
            <polygon points="125,375 205,310 285,375" fill="#9E5734" />
            <rect x="495" y="365" width="135" height="95" rx="8" fill="#D1AB7A" />
            <polygon points="475,370 562,302 650,370" fill="#8C4B2C" />
          </g>
        </g>
      );

    case 'ciel-conseil':
      return (
        <g>
          {/* Sunlit tree and circle of children with sticks */}
          <circle cx="400" cy="145" r="78" fill="#FBE3A5" fillOpacity="0.7" />
          {[190, 275, 360, 445, 530, 610].map((x, idx) => (
            <g key={x} transform={`translate(${x}, ${350 + (idx % 2) * 14})`}>
              <line x1="22" y1="-85" x2="10" y2="85" stroke="#6E4726" strokeWidth="6" strokeLinecap="round" />
              <circle cx="0" cy="0" r="18" fill="#5A3924" />
              <path d="M-20 75C-18 35 18 35 20 75Z" fill={idx % 2 === 0 ? '#D4663E' : '#2C5C7A'} />
            </g>
          ))}
        </g>
      );

    case 'ciel-poussee':
      return (
        <g>
          {/* Rising golden sky & clouds */}
          <circle cx="400" cy="160" r="150" fill="#FFF0C2" fillOpacity="0.45" />
          <g fill="#FFF9EC" fillOpacity="0.9">
            <circle cx="210" cy="135" r="62" />
            <circle cx="320" cy="115" r="75" />
            <circle cx="465" cy="120" r="72" />
            <circle cx="585" cy="140" r="60" />
          </g>
          {/* Dozens of sticks pushing upward in unison */}
          {[165, 225, 285, 345, 405, 465, 525, 585, 640].map((x, i) => (
            <line
              key={x}
              x1={x}
              y1="470"
              x2={x + (400 - x) * 0.14}
              y2={145 + (i % 3) * 14}
              stroke="#6B4323"
              strokeWidth="7"
              strokeLinecap="round"
            />
          ))}
        </g>
      );

    case 'ciel-etoiles':
      return (
        <g>
          {/* Big crescent moon & constellation */}
          <path d="M585 95A58 58 0 1 0 640 175A46 46 0 1 1 585 95Z" fill="#FCE396" />
          {[
            [130, 110], [210, 80], [285, 145], [370, 90], [450, 130],
            [510, 75], [685, 115], [175, 195], [335, 200], [485, 190],
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r={idx % 3 === 0 ? 5 : 3} fill="#FFF3C4" />
          ))}
          {/* Festive village glow */}
          <rect x="260" y="390" width="90" height="70" rx="6" fill="#465D78" />
          <polygon points="245,392 305,342 365,392" fill="#2B3E54" />
          <rect x="292" y="415" width="26" height="28" rx="4" fill="#F8D272" />
          <rect x="445" y="382" width="105" height="78" rx="6" fill="#465D78" />
          <polygon points="430,384 497,330 565,384" fill="#2B3E54" />
          <rect x="485" y="410" width="28" height="30" rx="4" fill="#F8D272" />
        </g>
      );

    case 'souris-tribu':
      return (
        <g>
          {/* Giant porcelain teapot & playful mice */}
          <ellipse cx="420" cy="340" rx="135" ry="110" fill="#F9F6EE" stroke="#486C8C" strokeWidth="5" />
          <path d="M550 300C615 290 620 385 545 385" stroke="#486C8C" strokeWidth="14" fill="none" strokeLinecap="round" />
          <path d="M292 330C240 315 235 265 260 250" stroke="#486C8C" strokeWidth="16" fill="none" strokeLinecap="round" />
          <ellipse cx="420" cy="235" rx="65" ry="18" fill="#486C8C" />
          <circle cx="420" cy="212" r="14" fill="#486C8C" />
          {[220, 310, 415, 515, 605].map((x, i) => (
            <g key={x} transform={`translate(${x}, ${445 - (i % 2) * 18})`}>
              <ellipse cx="0" cy="0" rx="22" ry="15" fill="#9A8F86" />
              <circle cx="-12" cy="-12" r="9" fill="#E8B8B0" />
              <circle cx="8" cy="-12" r="9" fill="#E8B8B0" />
              <circle cx="-8" cy="-2" r="2.2" fill="#1C1917" />
              <circle cx="4" cy="-2" r="2.2" fill="#1C1917" />
            </g>
          ))}
        </g>
      );

    case 'souris-chat':
      return (
        <g>
          {/* Doorway shadow & big cat silhouette with glowing golden eyes */}
          <rect x="260" y="90" width="280" height="410" rx="12" fill="#1C2230" />
          <ellipse cx="400" cy="370" rx="105" ry="125" fill="#2A3245" />
          <circle cx="400" cy="235" r="78" fill="#2A3245" />
          <polygon points="335,190 345,120 385,175" fill="#2A3245" />
          <polygon points="465,190 455,120 415,175" fill="#2A3245" />
          <ellipse cx="372" cy="230" rx="16" ry="11" fill="#F6C84C" />
          <ellipse cx="428" cy="230" rx="16" ry="11" fill="#F6C84C" />
          <ellipse cx="372" cy="230" rx="4" ry="9" fill="#1C1917" />
          <ellipse cx="428" cy="230" rx="4" ry="9" fill="#1C1917" />
          <path d="M320 250L260 242M320 262L258 268M480 250L540 242M480 262L542 268" stroke="#9AA3B5" strokeWidth="3" strokeLinecap="round" />
        </g>
      );

    case 'souris-ruse':
      return (
        <g>
          {/* Cozy arched mouse hole & chain of mice */}
          <path d="M530 480V315A85 85 0 0 1 700 315V480Z" fill="#3B2B1E" />
          <path d="M545 480V325A70 70 0 0 1 685 325V480Z" fill="#F2D08B" fillOpacity="0.28" />
          {[140, 235, 325, 415, 500].map((x, idx) => (
            <g key={x} transform={`translate(${x}, ${445 - (idx === 0 ? 12 : 0)})`}>
              <ellipse cx="0" cy="0" rx={idx === 0 ? 34 : 22} ry={idx === 0 ? 22 : 15} fill="#8E8177" />
              <circle cx={idx === 0 ? 16 : 10} cy={idx === 0 ? -16 : -11} r={idx === 0 ? 12 : 8} fill="#E7B7AE" />
              <circle cx={idx === 0 ? 24 : 14} cy="-3" r="2.5" fill="#1C1917" />
            </g>
          ))}
        </g>
      );

    case 'souris-fete':
      return (
        <g>
          {/* Warm glowing nest in moonlight */}
          <circle cx="645" cy="115" r="46" fill="#FCE5A2" />
          <ellipse cx="400" cy="405" rx="235" ry="95" fill="#B68B59" />
          <ellipse cx="400" cy="390" rx="205" ry="72" fill="#D9B582" />
          {/* Mama Mouse & snuggled little ones */}
          <ellipse cx="400" cy="360" rx="68" ry="44" fill="#8C7F75" />
          <circle cx="356" cy="322" r="22" fill="#E9BDB4" />
          <circle cx="444" cy="322" r="22" fill="#E9BDB4" />
          <path d="M376 355Q384 363 392 355M408 355Q416 363 424 355" stroke="#1C1917" strokeWidth="3" strokeLinecap="round" fill="none" />
          {[280, 325, 475, 520].map((x) => (
            <g key={x} transform={`translate(${x}, 392)`}>
              <ellipse cx="0" cy="0" rx="22" ry="16" fill="#A1958C" />
              <circle cx="-10" cy="-12" r="8" fill="#E9BDB4" />
              <circle cx="10" cy="-12" r="8" fill="#E9BDB4" />
            </g>
          ))}
        </g>
      );

    case 'moufette-mamie':
      return (
        <g>
          {/* Cozy tree root burrow */}
          <path d="M120 475C145 270 250 180 400 180C550 180 655 270 680 475Z" fill="#5A4128" />
          <ellipse cx="400" cy="395" rx="185" ry="120" fill="#F2D7A4" fillOpacity="0.32" />
          {/* Grandmother skunk & little Sophia */}
          <g transform="translate(310, 360)">
            <ellipse cx="40" cy="35" rx="58" ry="38" fill="#23201E" />
            <path d="M-8 18C22 -4 58 -4 88 22" stroke="#F7F5EF" strokeWidth="14" strokeLinecap="round" fill="none" />
            <circle cx="88" cy="22" r="24" fill="#23201E" />
            <circle cx="94" cy="18" r="3" fill="#F7F5EF" />
          </g>
          <g transform="translate(445, 392)">
            <ellipse cx="26" cy="24" rx="34" ry="22" fill="#23201E" />
            <path d="M-2 14C16 0 38 0 54 16" stroke="#F7F5EF" strokeWidth="9" strokeLinecap="round" fill="none" />
            <circle cx="0" cy="18" r="15" fill="#23201E" />
          </g>
        </g>
      );

    case 'moufette-sentier':
      return (
        <g>
          {/* Birch trunks & winding golden trail */}
          {[115, 225, 585, 685].map((x) => (
            <g key={x}>
              <rect x={x} y="65" width="32" height="390" rx="10" fill="#F3EFE6" stroke="#8A8277" strokeWidth="2.5" />
              <path d={`M${x + 6} 145H${x + 24}M${x + 8} 230H${x + 26}M${x + 5} 320H${x + 22}`} stroke="#8A8277" strokeWidth="3" strokeLinecap="round" />
            </g>
          ))}
          <path d="M260 540C330 430 475 410 410 315C380 270 400 220 420 185" stroke="#E8CE9C" strokeWidth="58" fill="none" strokeLinecap="round" />
          {/* Little Sophia walking forward */}
          <g transform="translate(365, 390)">
            <ellipse cx="32" cy="28" rx="38" ry="24" fill="#23201E" />
            <path d="M58 18C90 -18 118 2 92 32" stroke="#23201E" strokeWidth="20" strokeLinecap="round" fill="none" />
            <path d="M58 18C88 -12 108 4 88 28" stroke="#F7F5EF" strokeWidth="8" strokeLinecap="round" fill="none" />
            <circle cx="6" cy="22" r="18" fill="#23201E" />
          </g>
        </g>
      );

    case 'moufette-nature':
      return (
        <g>
          {/* Radiant Mother Nature silhouette crowned with leaves */}
          <circle cx="400" cy="255" r="175" fill="#FFF3C4" fillOpacity="0.28" />
          <path d="M325 470C340 340 360 275 400 275C440 275 460 340 475 470Z" fill="#4C7A5B" />
          <circle cx="400" cy="215" r="46" fill="#E8C798" />
          <path d="M342 200C362 145 438 145 458 200" stroke="#D9A043" strokeWidth="16" strokeLinecap="round" fill="none" />
          {/* Sparkles flowing to Sophia */}
          {[330, 365, 405, 445, 480].map((x, idx) => (
            <circle key={x} cx={x} cy={315 + (idx % 2) * 24} r="6" fill="#FCE28B" />
          ))}
          <g transform="translate(225, 408)">
            <ellipse cx="32" cy="24" rx="36" ry="22" fill="#23201E" />
            <path d="M-2 14C20 -4 48 -4 62 16" stroke="#F7F5EF" strokeWidth="9" strokeLinecap="round" fill="none" />
          </g>
        </g>
      );

    case 'moufette-retour':
      return (
        <g>
          {/* Sunlit meadow with playful fragrance ribbons */}
          <path d="M295 360C350 305 425 320 495 255C540 215 580 235 630 195" stroke="#FFF4CE" strokeWidth="8" strokeDasharray="10 12" strokeLinecap="round" fill="none" />
          <circle cx="635" cy="120" r="56" fill="#FCE5A2" fillOpacity="0.8" />
          <g transform="translate(250, 400)">
            <ellipse cx="34" cy="24" rx="38" ry="22" fill="#23201E" />
            <path d="M2 14C22 -4 50 -4 64 16" stroke="#F7F5EF" strokeWidth="9" strokeLinecap="round" fill="none" />
          </g>
          <g transform="translate(495, 385)">
            <ellipse cx="42" cy="32" rx="52" ry="34" fill="#23201E" />
            <path d="M0 18C26 -4 60 -4 84 18" stroke="#F7F5EF" strokeWidth="12" strokeLinecap="round" fill="none" />
          </g>
        </g>
      );

    case 'secrets-grenouille':
      return (
        <g>
          {/* Pond lily pads & smiling emerald frog */}
          <ellipse cx="420" cy="435" rx="145" ry="42" fill="#4E9467" />
          <ellipse cx="210" cy="460" rx="85" ry="26" fill="#3E8058" />
          <circle cx="420" cy="365" r="52" fill="#6BB35C" />
          <circle cx="395" cy="324" r="18" fill="#6BB35C" />
          <circle cx="445" cy="324" r="18" fill="#6BB35C" />
          <circle cx="395" cy="324" r="7" fill="#1C1917" />
          <circle cx="445" cy="324" r="7" fill="#1C1917" />
          <path d="M394 374Q420 394 446 374" stroke="#1E4B32" strokeWidth="4" strokeLinecap="round" fill="none" />
          <circle cx="420" cy="245" r="24" fill="#D9F9C6" fillOpacity="0.7" />
        </g>
      );

    case 'secrets-poisson':
      return (
        <g>
          {/* Leaping turquoise & silver fish */}
          <path d="M80 420Q200 390 320 420T560 420T740 420" stroke="#BCEAF0" strokeWidth="6" fill="none" strokeOpacity="0.75" />
          <g transform="translate(400, 265) rotate(-18)">
            <ellipse cx="0" cy="0" rx="95" ry="46" fill="#D7EFF3" stroke="#2D6E82" strokeWidth="4" />
            <polygon points="-85,0 -145,-42 -135,42" fill="#77C3D4" />
            <circle cx="52" cy="-8" r="7" fill="#1C1917" />
            <path d="M-25 -22Q0 -5 25 -22M-35 12Q-5 28 22 12" stroke="#5EAAC0" strokeWidth="3" fill="none" />
          </g>
          {[320, 365, 445, 495].map((x, i) => (
            <circle key={x} cx={x} cy={355 + (i % 2) * 18} r="7" fill="#E8FAFC" />
          ))}
        </g>
      );

    case 'secrets-arcenciel':
      return (
        <g>
          {/* Radiant 7-color rainbow curving into Little Wolf's pouch */}
          {['#E05A47', '#EB9340', '#F2C94C', '#58A868', '#4696B8', '#5B6CB5', '#9B65B5'].map(
            (color, idx) => (
              <path
                key={color}
                d={`M${95 + idx * 14} 440A${305 - idx * 14} ${295 - idx * 14} 0 0 1 ${705 - idx * 14} 440`}
                stroke={color}
                strokeWidth="14"
                fill="none"
                strokeOpacity="0.88"
              />
            ),
          )}
          {/* Glowing pouch at center */}
          <path d="M350 400L370 355H430L450 400C465 445 445 485 400 485C355 485 335 445 350 400Z" fill="#B57A46" stroke="#6B4320" strokeWidth="4" />
          <circle cx="400" cy="340" r="46" fill="#FFF3C4" fillOpacity="0.55" />
        </g>
      );

    case 'secrets-sourires':
      return (
        <g>
          {/* Burst of colorful sparkles across Turtle Island night sky */}
          <circle cx="400" cy="275" r="170" fill="#FFEAB0" fillOpacity="0.2" />
          {[
            [240, 210, '#E05A47'], [310, 150, '#F2C94C'], [400, 125, '#58A868'],
            [495, 155, '#4696B8'], [565, 220, '#9B65B5'], [290, 285, '#EB9340'],
            [510, 285, '#F2C94C'], [370, 225, '#FFF3C4'], [440, 235, '#7AD1C4'],
          ].map(([cx, cy, fill], idx) => (
            <circle key={idx} cx={cx as number} cy={cy as number} r={idx % 2 === 0 ? 12 : 8} fill={fill as string} />
          ))}
          <path d="M355 425L372 385H428L445 425C458 462 440 495 400 495C360 495 342 462 355 425Z" fill="#C4874E" />
        </g>
      );

    case 'simbi-riviere':
      return (
        <g>
          {/* Sparkling tropical waterfall & joyful splashes */}
          <path d="M290 120C320 260 300 370 250 510H560C510 370 495 260 520 120Z" fill="#45AFC2" fillOpacity="0.82" />
          <path d="M345 140C360 260 350 370 330 480M455 140C445 260 455 370 475 480" stroke="#D9F6FA" strokeWidth="6" strokeLinecap="round" fill="none" />
          <circle cx="220" cy="235" r="24" fill="#E57A44" />
          <circle cx="585" cy="220" r="22" fill="#F2C14E" />
        </g>
      );

    case 'simbi-clef':
      return (
        <g>
          {/* Giant glowing golden key beneath mossy boulder */}
          <circle cx="400" cy="265" r="145" fill="#FFE79A" fillOpacity="0.22" />
          <g transform="translate(400, 265) rotate(-18)">
            <circle cx="-75" cy="0" r="46" stroke="#F4C852" strokeWidth="18" fill="none" />
            <line x1="-28" y1="0" x2="120" y2="0" stroke="#F4C852" strokeWidth="18" strokeLinecap="round" />
            <line x1="72" y1="0" x2="72" y2="36" stroke="#F4C852" strokeWidth="16" strokeLinecap="round" />
            <line x1="106" y1="0" x2="106" y2="28" stroke="#F4C852" strokeWidth="16" strokeLinecap="round" />
          </g>
          <ellipse cx="400" cy="465" rx="220" ry="85" fill="#3B4D47" />
        </g>
      );

    case 'simbi-secheresse':
      return (
        <g>
          {/* Dry stony riverbed & thoughtful toad */}
          <circle cx="620" cy="115" r="58" fill="#FDE8BA" />
          {[190, 295, 420, 530, 625].map((x, idx) => (
            <ellipse key={x} cx={x} cy={465 + (idx % 2) * 16} rx="42" ry="18" fill="#8C7359" />
          ))}
          <g transform="translate(365, 350)">
            <ellipse cx="35" cy="45" rx="68" ry="44" fill="#6D7D4E" />
            <circle cx="15" cy="8" r="18" fill="#6D7D4E" />
            <circle cx="55" cy="8" r="18" fill="#6D7D4E" />
            <circle cx="15" cy="8" r="6" fill="#1C1917" />
            <circle cx="55" cy="8" r="6" fill="#1C1917" />
          </g>
        </g>
      );

    case 'simbi-partage':
      return (
        <g>
          {/* Radiant golden sunbeams & Neverland lagoon cascade returning */}
          <circle cx="400" cy="215" r="195" fill="#FFF2B8" fillOpacity="0.28" />
          <circle cx="400" cy="215" r="115" fill="#FFE694" fillOpacity="0.32" />
          {/* Lush tropical hills & cliffs */}
          <path d="M0 355Q140 245 290 320T585 295T800 335V560H0Z" fill="#236459" />
          <path d="M90 365Q225 270 345 350L325 460H90Z" fill="#327D6A" />
          <path d="M475 355Q600 260 740 345V465H475Z" fill="#2C7362" />
          {/* Sparkling turquoise waterfall */}
          <path d="M352 290C350 360 338 410 315 460H485C462 410 450 360 448 290Z" fill="#5CE1E6" fillOpacity="0.88" />
          <path d="M372 295C370 360 362 405 348 455H452C438 405 430 360 428 295Z" fill="#B8F7FA" fillOpacity="0.82" />
          {/* Shimmering lagoon ripples */}
          <ellipse cx="400" cy="470" rx="345" ry="72" fill="#2CA7B3" />
          <path d="M110 455Q255 415 400 455T690 455" stroke="#D9F8FC" strokeWidth="8" fill="none" strokeLinecap="round" />
          <path d="M165 495Q305 460 445 495T715 495" stroke="#9EE6F0" strokeWidth="6" fill="none" strokeLinecap="round" />
          {/* Mossy river boulder & happy toad returning the golden key */}
          <ellipse cx="220" cy="462" rx="88" ry="38" fill="#466B53" />
          <g transform="translate(215, 412)">
            <ellipse cx="0" cy="18" rx="36" ry="26" fill="#6F8C4E" />
            <circle cx="-12" cy="-6" r="11" fill="#6F8C4E" />
            <circle cx="12" cy="-6" r="11" fill="#6F8C4E" />
            <circle cx="-12" cy="-6" r="4" fill="#1C1917" />
            <circle cx="12" cy="-6" r="4" fill="#1C1917" />
            <path d="M-14 14Q0 24 14 14" stroke="#2C3A1E" strokeWidth="3" fill="none" strokeLinecap="round" />
          </g>
          {/* Radiant golden key & swirling fairy sparkles */}
          <g transform="translate(400, 195)">
            <circle cx="0" cy="0" r="32" stroke="#F8D258" strokeWidth="11" fill="none" />
            <line x1="0" y1="32" x2="0" y2="112" stroke="#F8D258" strokeWidth="11" strokeLinecap="round" />
            <line x1="0" y1="82" x2="26" y2="82" stroke="#F8D258" strokeWidth="9" strokeLinecap="round" />
            <line x1="0" y1="102" x2="20" y2="102" stroke="#F8D258" strokeWidth="9" strokeLinecap="round" />
          </g>
          {[
            [285, 295, 6], [322, 260, 5], [358, 232, 7], [448, 225, 6],
            [490, 255, 5], [532, 290, 7], [310, 355, 4], [492, 345, 5],
            [375, 138, 5], [435, 145, 4],
          ].map(([cx, cy, r], i) => (
            <circle key={i} cx={cx} cy={cy} r={r} fill="#FFF4B8" />
          ))}
          {/* Blooming coral hibiscus blossoms framing the bank */}
          {[
            [115, 485, '#F26D7D'], [165, 515, '#F7A84B'],
            [635, 495, '#F26D7D'], [685, 465, '#F7A84B'],
          ].map(([x, y, col], idx) => (
            <g key={idx} transform={`translate(${x}, ${y})`}>
              <circle cx="-10" cy="-6" r="11" fill={String(col)} />
              <circle cx="10" cy="-6" r="11" fill={String(col)} />
              <circle cx="0" cy="10" r="11" fill={String(col)} />
              <circle cx="0" cy="0" r="5" fill="#FFF0A8" />
            </g>
          ))}
        </g>
      );

    case 'haches-chute':
      return (
        <g>
          {/* Wooden pier & concentric splash rings */}
          <rect x="0" y="340" width="285" height="28" rx="4" fill="#8E6240" />
          <rect x="75" y="368" width="22" height="145" fill="#6E492D" />
          <rect x="215" y="368" width="22" height="145" fill="#6E492D" />
          <ellipse cx="485" cy="430" rx="125" ry="26" stroke="#E6F5F7" strokeWidth="5" fill="none" />
          <ellipse cx="485" cy="430" rx="68" ry="14" stroke="#FFFFFF" strokeWidth="4" fill="none" />
          <circle cx="485" cy="365" r="10" fill="#E6F5F7" />
          <circle cx="445" cy="380" r="7" fill="#E6F5F7" />
          <circle cx="525" cy="378" r="8" fill="#E6F5F7" />
        </g>
      );

    case 'haches-or':
      return (
        <g>
          {/* Glowing golden axe rising above emerald waves */}
          <circle cx="400" cy="255" r="165" fill="#FFF0B3" fillOpacity="0.32" />
          <g transform="translate(400, 275) rotate(-14)">
            <rect x="-12" y="-115" width="24" height="260" rx="10" fill="#B57A35" />
            <path d="M10 -95C68 -108 112 -82 112 -38C112 6 68 28 10 12Z" fill="#F5C846" stroke="#9C6E19" strokeWidth="4" />
          </g>
          <path d="M80 455Q200 420 320 455T560 455T740 455" stroke="#B7E4E8" strokeWidth="7" fill="none" />
        </g>
      );

    case 'haches-argent':
      return (
        <g>
          {/* Silver axe & humble iron axe side by side */}
          <g transform="translate(300, 285) rotate(-12)">
            <rect x="-10" y="-105" width="20" height="230" rx="8" fill="#7D6249" />
            <path d="M8 -88C58 -98 94 -75 94 -36C94 4 58 22 8 10Z" fill="#E3EDF2" stroke="#6E8799" strokeWidth="4" />
          </g>
          <g transform="translate(505, 285) rotate(12)">
            <rect x="-10" y="-105" width="20" height="230" rx="8" fill="#8C623E" />
            <path d="M-8 -88C-58 -98 -94 -75 -94 -36C-94 4 -58 22 -8 10Z" fill="#6F7982" stroke="#3F474F" strokeWidth="4" />
          </g>
        </g>
      );

    case 'haches-verite':
      return (
        <g>
          {/* All three axes gleaming harmoniously on sunlit pier */}
          <circle cx="400" cy="185" r="120" fill="#FFF1BD" fillOpacity="0.55" />
          <rect x="115" y="405" width="570" height="44" rx="8" fill="#8F6543" />
          {[
            [270, '#6F7982', '#3F474F'],
            [400, '#F5C846', '#9C6E19'],
            [530, '#E3EDF2', '#6E8799'],
          ].map(([x, fill, stroke]) => (
            <g key={x as number} transform={`translate(${x}, 315)`}>
              <rect x="-9" y="-75" width="18" height="175" rx="8" fill="#7A5232" />
              <path d="M8 -62C52 -72 80 -52 80 -22C80 8 52 24 8 12Z" fill={fill as string} stroke={stroke as string} strokeWidth="3.5" />
            </g>
          ))}
        </g>
      );

    case 'castor-chantier':
      return (
        <g>
          {/* Beaver lodge neatly woven on the river */}
          <ellipse cx="400" cy="395" rx="165" ry="105" fill="#7D5232" />
          <path d="M265 395L535 395M290 355L510 355M325 320L475 320" stroke="#5A3920" strokeWidth="8" strokeLinecap="round" />
          <path d="M80 465Q220 435 360 465T640 465T760 465" stroke="#B7DCE8" strokeWidth="7" fill="none" />
          <circle cx="635" cy="145" r="56" fill="#788A9B" fillOpacity="0.7" />
          <circle cx="690" cy="155" r="46" fill="#677A8C" fillOpacity="0.7" />
        </g>
      );

    case 'castor-orage':
      return (
        <g>
          {/* Dramatic storm clouds, lightning & swirling river */}
          <polygon points="420,95 375,215 415,215 365,335 465,185 422,185" fill="#FCE27F" />
          {[140, 210, 280, 495, 565, 635].map((x) => (
            <line key={x} x1={x} y1="150" x2={x - 32} y2="375" stroke="#C5DCE8" strokeWidth="3" strokeOpacity="0.55" strokeLinecap="round" />
          ))}
          <path d="M120 435L265 405M345 450L505 420M545 440L675 412" stroke="#7A5232" strokeWidth="12" strokeLinecap="round" />
        </g>
      );

    case 'castor-tristesse':
      return (
        <g>
          {/* Sunbeam breaking through clouds onto Beaver on stump */}
          <polygon points="480,0 640,0 440,460 280,460" fill="#FAE5AD" fillOpacity="0.24" />
          <rect x="330" y="395" width="110" height="75" rx="12" fill="#7A5233" />
          <ellipse cx="385" cy="355" rx="52" ry="42" fill="#8C5936" />
          <circle cx="385" cy="308" r="30" fill="#8C5936" />
          <circle cx="373" cy="302" r="3.5" fill="#1C1917" />
          <circle cx="397" cy="302" r="3.5" fill="#1C1917" />
          <ellipse cx="448" cy="382" rx="34" ry="14" fill="#5A3A24" />
        </g>
      );

    case 'castor-rebatir':
      return (
        <g>
          {/* Bright sun, soft rainbow & sturdy rebuilt lodge */}
          <circle cx="625" cy="125" r="58" fill="#FCE28B" />
          <path d="M125 360A255 245 0 0 1 635 360" stroke="#F4D37C" strokeWidth="14" strokeOpacity="0.45" fill="none" />
          <ellipse cx="400" cy="385" rx="180" ry="115" fill="#875835" />
          <path d="M250 385L550 385M278 340L522 340M318 300L482 300" stroke="#5C3A20" strokeWidth="9" strokeLinecap="round" />
          <path d="M90 475Q240 445 390 475T690 475" stroke="#BFE8F5" strokeWidth="8" fill="none" />
        </g>
      );
  }
}

export function StoryPlateIllustrationPart3({
  plateId,
  alt,
  className = 'w-full h-full',
}: StoryPlateIllustrationPart3Props) {
  const palette = SCENE_PALETTES[plateId];
  const gradId = `p3-sky-${plateId}`;

  return (
    <svg
      viewBox="0 0 800 600"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={alt}
      className={className}
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={palette.skyTop} />
          <stop offset="100%" stopColor={palette.skyBottom} />
        </linearGradient>
      </defs>

      {/* Sky */}
      <rect width="800" height="600" fill={`url(#${gradId})`} />

      {/* Quiet night stars when applicable */}
      {palette.night && (
        <g fill="#FFF4CC" fillOpacity="0.65">
          <circle cx="110" cy="78" r="2.5" />
          <circle cx="245" cy="64" r="3" />
          <circle cx="380" cy="82" r="2" />
          <circle cx="535" cy="58" r="2.8" />
          <circle cx="695" cy="88" r="2.5" />
        </g>
      )}

      {/* Layered storybook hills */}
      <path d="M0 430Q210 355 430 420T800 400V600H0Z" fill={palette.hillBack} />
      <path d="M0 465Q260 415 515 470T800 455V600H0Z" fill={palette.hillFront} />
      <rect y="495" width="800" height="105" fill={palette.ground} />

      {/* Bespoke tale-specific motif */}
      {renderSceneMotif(plateId, palette)}

      {/* Subtle archival parchment frame */}
      <rect
        x="18"
        y="18"
        width="764"
        height="564"
        rx="12"
        stroke="#F9F7F2"
        strokeOpacity="0.35"
        strokeWidth="2"
      />
    </svg>
  );
}

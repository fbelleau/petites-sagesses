import type { ReactNode } from 'react';

export type Part2PlateId =
  | 'lili-amis'
  | 'lili-fuite'
  | 'lili-retrouvailles'
  | 'lili-sylvette'
  | 'sirene-montagne'
  | 'sirene-chatpoisson'
  | 'sirene-atelier'
  | 'sirene-fete'
  | 'sirene-sylvette'
  | 'jacqueline-marche'
  | 'jacqueline-nuages'
  | 'jacqueline-conseils'
  | 'jacqueline-recolte'
  | 'jacqueline-sylvette'
  | 'plume-rencontre'
  | 'plume-neige'
  | 'plume-desert'
  | 'plume-retour'
  | 'plume-sylvette'
  | 'samik-silence'
  | 'samik-animaux'
  | 'samik-potiers'
  | 'samik-chant'
  | 'samik-sylvette';

interface SylvettePlateTheme {
  bgTop: string;
  bgBottom: string;
  glow: string;
  frame: string;
  branch: string;
  owlFill: string;
  wingFill: string;
  accent: string;
  ornament: ReactNode;
}

function SylvetteThemedPlate({
  id,
  alt,
  className,
  theme,
}: {
  id: string;
  alt: string;
  className: string;
  theme: SylvettePlateTheme;
}) {
  return (
    <svg viewBox="0 0 800 600" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label={alt} className={className}>
      <defs>
        <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={theme.bgTop} />
          <stop offset="100%" stopColor={theme.bgBottom} />
        </linearGradient>
        <radialGradient id={`${id}-glow`} cx="50%" cy="42%" r="48%">
          <stop offset="0%" stopColor={theme.glow} stopOpacity="0.45" />
          <stop offset="100%" stopColor={theme.bgBottom} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="800" height="600" fill={`url(#${id}-bg)`} />
      <rect width="800" height="600" fill={`url(#${id}-glow)`} />
      <rect x="24" y="24" width="752" height="552" rx="6" stroke={theme.frame} strokeOpacity="0.4" strokeWidth="1.8" />
      <g fill={theme.glow} fillOpacity="0.85">
        <circle cx="118" cy="108" r="3" />
        <circle cx="194" cy="86" r="2.2" />
        <circle cx="626" cy="96" r="2.8" />
        <circle cx="690" cy="138" r="2.4" />
        <circle cx="145" cy="212" r="2" />
        <circle cx="658" cy="222" r="2.2" />
      </g>
      {theme.ornament}
      {/* Perch branch */}
      <path d="M96 426C250 398 552 398 704 428" stroke={theme.branch} strokeWidth="12" strokeLinecap="round" />
      <path d="M96 426C250 398 552 398 704 428" stroke="#1C1917" strokeOpacity="0.25" strokeWidth="2" strokeLinecap="round" />
      {/* Brass storytelling lantern hanging left */}
      <g transform="translate(172, 412)">
        <line x1="28" y1="-2" x2="28" y2="26" stroke="#3D2C1E" strokeWidth="3" />
        <circle cx="28" cy="56" r="38" fill={theme.glow} fillOpacity="0.34" />
        <path d="M16 28H40L44 76H12L16 28Z" fill="#FBE7A6" stroke="#3D2C1E" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M10 28H46L28 16Z" fill="#C98A32" stroke="#3D2C1E" strokeWidth="2.2" strokeLinejoin="round" />
        <rect x="12" y="76" width="32" height="8" rx="3" fill="#C98A32" stroke="#3D2C1E" strokeWidth="2" />
        <path d="M28 42C33 50 33 60 28 65C23 60 23 50 28 42Z" fill="#F29B30" />
      </g>
      {/* Open blank storybook resting on right */}
      <g transform="translate(534, 344)">
        <path d="M10 56C40 42 74 44 96 58C118 44 152 42 182 56L172 108C144 94 116 96 96 108C76 96 48 94 20 108L10 56Z" fill="#FAF4E6" stroke="#3D2C1E" strokeWidth="2.4" strokeLinejoin="round" />
        <line x1="96" y1="58" x2="96" y2="108" stroke="#9C8466" strokeWidth="2" />
        <path d="M30 68C50 62 72 64 84 72M34 82C54 76 74 78 86 86M108 72C122 64 144 62 162 68M106 86C122 78 142 76 158 82" stroke="#B7A388" strokeWidth="1.8" strokeLinecap="round" />
      </g>
      {/* Sylvette the Owl */}
      <g transform="translate(295, 158)">
        <path d="M42 108C42 54 72 22 105 22C138 22 168 54 168 108C168 180 148 224 105 244C62 224 42 180 42 108Z" fill={theme.owlFill} stroke="#2A201A" strokeWidth="3" strokeLinejoin="round" />
        <path d="M54 54L36 16L74 36M156 54L174 16L136 36" fill={theme.wingFill} stroke="#2A201A" strokeWidth="2.8" strokeLinejoin="round" />
        <path d="M48 122C68 138 72 186 58 218C46 200 38 162 48 122Z" fill={theme.wingFill} stroke="#2A201A" strokeWidth="2.5" />
        <path d="M162 122C142 138 138 186 152 218C164 200 172 162 162 122Z" fill={theme.wingFill} stroke="#2A201A" strokeWidth="2.5" />
        <circle cx="80" cy="98" r="24" fill="#FCF9F2" stroke="#2A201A" strokeWidth="2.4" />
        <circle cx="130" cy="98" r="24" fill="#FCF9F2" stroke="#2A201A" strokeWidth="2.4" />
        <circle cx="80" cy="98" r="11" fill={theme.accent} stroke="#2A201A" strokeWidth="2" />
        <circle cx="130" cy="98" r="11" fill={theme.accent} stroke="#2A201A" strokeWidth="2" />
        <circle cx="80" cy="98" r="5" fill="#1C1917" />
        <circle cx="130" cy="98" r="5" fill="#1C1917" />
        <circle cx="77" cy="95" r="2" fill="#FFFFFF" />
        <circle cx="127" cy="95" r="2" fill="#FFFFFF" />
        <path d="M97 116L105 132L113 116Z" fill="#DF9336" stroke="#2A201A" strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M84 158C91 165 98 165 105 158C112 165 119 165 126 158M88 182C96 189 114 189 122 182M94 204C101 210 109 210 116 204" stroke="#8A6E56" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M84 240V256M92 243V258M118 243V258M126 240V256" stroke="#DF9336" strokeWidth="3.2" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export function StoryPlateIllustrationPart2({
  plateId,
  alt,
  className = 'w-full h-full',
}: {
  plateId: Part2PlateId;
  alt: string;
  className?: string;
}) {
  switch (plateId) {
    /* ==================== TALE 08: LILI ET SON PETIT FRÈRE ==================== */
    case 'lili-amis':
      return (
        <svg viewBox="0 0 800 600" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label={alt} className={className}>
          <defs>
            <linearGradient id="laSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F6E9D7" />
              <stop offset="100%" stopColor="#E6D5BA" />
            </linearGradient>
          </defs>
          <rect width="800" height="600" fill="url(#laSky)" />
          <rect x="24" y="24" width="752" height="552" rx="6" stroke="#9B7E5E" strokeOpacity="0.4" strokeWidth="1.6" />
          {/* Soft woodland hills & milk river */}
          <path d="M24 345C170 295 340 315 510 355C630 385 710 355 776 330V576H24V345Z" fill="#9BB18B" />
          <path d="M24 460C180 415 385 450 545 485C655 510 725 495 776 472V576H24V460Z" fill="#FBF5E8" stroke="#C5B293" strokeWidth="2.5" />
          <path d="M90 520C210 500 320 515 440 538M520 535C620 542 700 528 750 512" stroke="#D8C8AE" strokeWidth="2.2" strokeLinecap="round" />
          {/* Traditional clay wood oven (left) */}
          <g transform="translate(88, 250)">
            <path d="M24 148V74C24 28 142 28 142 74V148H24Z" fill="#F2E4CC" stroke="#5B4331" strokeWidth="2.8" />
            <rect x="64" y="8" width="38" height="36" rx="4" fill="#E3CEAE" stroke="#5B4331" strokeWidth="2.4" />
            <path d="M56 148V98C56 76 110 76 110 98V148Z" fill="#4A2A1B" stroke="#5B4331" strokeWidth="2.5" />
            <ellipse cx="83" cy="134" rx="22" ry="10" fill="#E09A43" />
            <path d="M78 4C72 -14 90 -24 84 -42M92 2C98 -12 86 -26 96 -38" stroke="#C8B9A6" strokeWidth="3" strokeLinecap="round" />
          </g>
          {/* Wild apple tree loaded with rosy apples (right) */}
          <g transform="translate(474, 108)">
            <path d="M104 166C106 230 98 280 86 322H144C132 280 124 230 126 166Z" fill="#7D5236" stroke="#452E1E" strokeWidth="2.6" />
            <circle cx="115" cy="118" r="88" fill="#6D8E5D" stroke="#425838" strokeWidth="2.5" />
            <circle cx="60" cy="138" r="56" fill="#7B9B6A" stroke="#425838" strokeWidth="2.2" />
            <circle cx="172" cy="140" r="58" fill="#608051" stroke="#425838" strokeWidth="2.2" />
            {[
              [78, 104], [126, 86], [164, 128], [52, 150], [108, 152], [148, 168], [88, 174],
            ].map(([cx, cy]) => (
              <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="10" fill="#C9453B" stroke="#5E1F1A" strokeWidth="1.8" />
            ))}
          </g>
          {/* Wild geese silhouette high in sky */}
          <g stroke="#5E4D42" strokeWidth="2.8" strokeLinecap="round" fill="none">
            <path d="M270 118C280 108 292 108 302 118C312 108 324 108 334 118" />
            <path d="M342 94C350 86 360 86 368 94C376 86 386 86 394 94" />
            <path d="M214 142C222 134 232 134 240 142C248 134 258 134 266 142" />
          </g>
        </svg>
      );

    case 'lili-fuite':
      return (
        <svg viewBox="0 0 800 600" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label={alt} className={className}>
          <defs>
            <linearGradient id="lfSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#E6C2A8" />
              <stop offset="100%" stopColor="#F6E5CF" />
            </linearGradient>
          </defs>
          <rect width="800" height="600" fill="url(#lfSky)" />
          <rect x="24" y="24" width="752" height="552" rx="6" stroke="#8C634C" strokeOpacity="0.4" strokeWidth="1.6" />
          {/* Golden sunset sun */}
          <circle cx="620" cy="148" r="56" fill="#F8D794" fillOpacity="0.85" />
          {/* Silver birch trunks */}
          {[78, 152, 668, 728].map((x) => (
            <rect key={x} x={x} y="24" width="24" height="430" fill="#F7F2E7" stroke="#5E5248" strokeWidth="2" />
          ))}
          {/* Forest meadow & curving refuge canopy of apple branches */}
          <path d="M24 410C220 365 560 365 776 410V576H24V410Z" fill="#7D9869" />
          <path d="M180 280C260 190 540 190 620 280C560 325 240 325 180 280Z" fill="#5D7D4E" stroke="#3B5232" strokeWidth="2.5" />
          {[260, 340, 445, 535].map((x, idx) => (
            <circle key={x} cx={x} cy={258 + (idx % 2) * 18} r="10" fill="#C9453B" stroke="#5A201B" strokeWidth="1.8" />
          ))}
          {/* Lili cradling her little brother tucked beneath the sheltering boughs */}
          <g transform="translate(310, 314)">
            {/* Lili's red skirt & headscarf */}
            <path d="M40 112L14 198H116L90 112Z" fill="#C64B3D" stroke="#40221C" strokeWidth="2.5" />
            <circle cx="65" cy="74" r="24" fill="#F5D3B3" stroke="#40221C" strokeWidth="2.3" />
            <path d="M38 72C42 40 90 40 92 74C78 58 52 58 38 72Z" fill="#E6A942" stroke="#40221C" strokeWidth="2.2" />
            {/* Little brother in blue tunic held safely */}
            <path d="M98 118C98 96 146 96 146 118V174H98V118Z" fill="#4E7EA3" stroke="#283C4D" strokeWidth="2.4" />
            <circle cx="122" cy="88" r="19" fill="#F5D3B3" stroke="#40221C" strokeWidth="2.2" />
            <path d="M104 82C110 66 136 66 140 82Z" fill="#8C5934" />
          </g>
          {/* Pursuing wild geese flying high past the shelter */}
          <g stroke="#4A3E36" strokeWidth="3.2" strokeLinecap="round" fill="none">
            <path d="M168 116C184 98 206 98 220 116C234 98 256 98 272 116" />
            <path d="M326 92C342 74 364 74 378 92C392 74 414 74 430 92" />
            <path d="M454 134C468 118 488 118 500 134C512 118 532 118 546 134" />
          </g>
        </svg>
      );

    case 'lili-retrouvailles':
      return (
        <svg viewBox="0 0 800 600" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label={alt} className={className}>
          <defs>
            <linearGradient id="lrSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F5DEBB" />
              <stop offset="100%" stopColor="#FBF3E4" />
            </linearGradient>
          </defs>
          <rect width="800" height="600" fill="url(#lrSky)" />
          <rect x="24" y="24" width="752" height="552" rx="6" stroke="#9C7A58" strokeOpacity="0.4" strokeWidth="1.6" />
          <circle cx="150" cy="126" r="52" fill="#F7C96B" fillOpacity="0.8" />
          {/* Cozy wooden Russian cottage with carved gable */}
          <g transform="translate(210, 148)">
            <polygon points="190,10 18,142 362,142" fill="#B64B38" stroke="#47281E" strokeWidth="3" strokeLinejoin="round" />
            <rect x="46" y="142" width="288" height="198" fill="#D5A672" stroke="#47281E" strokeWidth="3" />
            <rect x="150" y="218" width="80" height="122" rx="4" fill="#7D4F2D" stroke="#47281E" strokeWidth="2.6" />
            <rect x="74" y="182" width="54" height="58" rx="3" fill="#FCE7A2" stroke="#47281E" strokeWidth="2.5" />
            <rect x="252" y="182" width="54" height="58" rx="3" fill="#FCE7A2" stroke="#47281E" strokeWidth="2.5" />
          </g>
          {/* Garden path & picket fence */}
          <path d="M24 446H776V576H24V446Z" fill="#89A372" />
          <path d="M350 488C340 526 312 552 280 576H520C488 552 460 526 450 488H350Z" fill="#E7D4B1" />
          <g fill="#F8F1E3" stroke="#6B533C" strokeWidth="2">
            {[60, 100, 140, 180, 580, 620, 660, 700].map((x) => (
              <rect key={x} x={x} y="408" width="20" height="72" rx="4" />
            ))}
          </g>
          {/* Warm reunion blossoms */}
          {[
            [250, 515, '#D9534F'], [290, 536, '#F2C14E'], [520, 520, '#D9534F'], [565, 538, '#F2C14E'],
          ].map(([cx, cy, fill]) => (
            <circle key={`${cx}-${cy}`} cx={Number(cx)} cy={Number(cy)} r="10" fill={String(fill)} />
          ))}
        </svg>
      );

    case 'lili-sylvette':
      return (
        <SylvetteThemedPlate
          id="lili-syl"
          alt={alt}
          className={className}
          theme={{
            bgTop: '#4A3A47',
            bgBottom: '#785A56',
            glow: '#F8D69B',
            frame: '#F4DFC1',
            branch: '#D8CEBF',
            owlFill: '#F4ECE0',
            wingFill: '#C5B097',
            accent: '#E7B04C',
            ornament: (
              <g>
                <rect x="76" y="24" width="24" height="552" fill="#F4EFE6" fillOpacity="0.24" />
                <rect x="694" y="24" width="28" height="552" fill="#F4EFE6" fillOpacity="0.24" />
                <circle cx="242" cy="390" r="14" fill="#C9453B" stroke="#471C18" strokeWidth="2" />
                <circle cx="510" cy="396" r="12" fill="#C9453B" stroke="#471C18" strokeWidth="2" />
              </g>
            ),
          }}
        />
      );

    /* ==================== TALE 09: LA SIRÈNE DE GOUGOUNEQUIT ==================== */
    case 'sirene-montagne':
      return (
        <svg viewBox="0 0 800 600" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label={alt} className={className}>
          <defs>
            <linearGradient id="smSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1D4B67" />
              <stop offset="62%" stopColor="#3B839B" />
              <stop offset="100%" stopColor="#65B2BE" />
            </linearGradient>
          </defs>
          <rect width="800" height="600" fill="url(#smSky)" />
          <rect x="24" y="24" width="752" height="552" rx="6" stroke="#E8DFC5" strokeOpacity="0.4" strokeWidth="1.6" />
          {/* Full luminous moon */}
          <circle cx="642" cy="126" r="56" fill="#FBF1D1" />
          <circle cx="642" cy="126" r="78" fill="#FBF1D1" fillOpacity="0.18" />
          {/* Shimmering coastal waves */}
          <path d="M24 388C130 356 260 405 395 378C530 352 660 398 776 372V576H24V388Z" fill="#2A6E85" />
          <path d="M24 468C160 442 320 488 490 462C610 444 700 475 776 460V576H24V468Z" fill="#1C5266" />
          {/* Sea rock mound */}
          <path d="M168 480C215 358 585 358 632 480Z" fill="#5D6B73" stroke="#2D373D" strokeWidth="3" />
          {/* Colorful mountain of stray flip-flops (gougounes) */}
          {[
            [270, 372, -24, '#EE7F73'], [334, 344, 15, '#F6C85F'], [404, 326, -12, '#69C6B8'],
            [474, 348, 22, '#F29A52'], [304, 404, 18, '#E66BA2'], [386, 386, -8, '#F6C85F'],
            [456, 396, -20, '#85D4E3'], [520, 388, 28, '#EE7F73'], [346, 434, 8, '#69C6B8'],
            [426, 432, -16, '#F29A52'],
          ].map(([x, y, rot, col], i) => (
            <g key={i} transform={`translate(${x}, ${y}) rotate(${rot})`}>
              <ellipse cx="0" cy="0" rx="28" ry="13" fill={String(col)} stroke="#233742" strokeWidth="2.2" />
              <path d="M-14 -4L4 0L-14 5" stroke="#FFF8EB" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
            </g>
          ))}
        </svg>
      );

    case 'sirene-chatpoisson':
      return (
        <svg viewBox="0 0 800 600" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label={alt} className={className}>
          <defs>
            <linearGradient id="scSea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#26647E" />
              <stop offset="100%" stopColor="#163E52" />
            </linearGradient>
          </defs>
          <rect width="800" height="600" fill="url(#scSea)" />
          <rect x="24" y="24" width="752" height="552" rx="6" stroke="#CBE9EA" strokeOpacity="0.38" strokeWidth="1.6" />
          {/* Moonbeams underwater */}
          <polygon points="310,24 490,24 610,576 190,576" fill="#9CE0E2" fillOpacity="0.1" />
          {/* Rising glowing idea bubble */}
          <g transform="translate(466, 128)">
            <circle cx="72" cy="72" r="66" fill="#FBEBA8" fillOpacity="0.22" />
            <circle cx="72" cy="72" r="46" fill="#FBEBA8" stroke="#F6C85F" strokeWidth="3" />
            <path d="M72 44V98M45 72H99M53 53L91 91M91 53L53 91" stroke="#E59835" strokeWidth="3.5" strokeLinecap="round" />
          </g>
          {/* Playful whiskered Catfish (Chat-poisson) */}
          <g transform="translate(174, 248)">
            <path d="M36 96C80 28 242 26 306 94C244 166 84 168 36 96Z" fill="#6CB5BE" stroke="#183846" strokeWidth="3" />
            <path d="M300 94L374 44L356 96L376 146L300 94Z" fill="#4C96A3" stroke="#183846" strokeWidth="3" strokeLinejoin="round" />
            {/* Cat ears! */}
            <path d="M98 48L108 14L138 38M152 38L174 14L184 44" fill="#6CB5BE" stroke="#183846" strokeWidth="2.8" strokeLinejoin="round" />
            <circle cx="116" cy="86" r="11" fill="#FBF5E6" stroke="#183846" strokeWidth="2.4" />
            <circle cx="116" cy="86" r="5" fill="#183846" />
            {/* Whiskers */}
            <path d="M56 96L10 82M56 106L8 108M58 116L18 132" stroke="#F8E7B9" strokeWidth="3" strokeLinecap="round" />
          </g>
          {/* Floating pearl bubbles */}
          {[220, 260, 310, 560, 620].map((cx, i) => (
            <circle key={cx} cx={cx} cy={460 - i * 48} r={8 + (i % 3) * 4} fill="#D9F6F6" fillOpacity="0.45" stroke="#FFFFFF" strokeWidth="1.5" />
          ))}
        </svg>
      );

    case 'sirene-atelier':
      return (
        <svg viewBox="0 0 800 600" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label={alt} className={className}>
          <defs>
            <linearGradient id="saSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#72B9C4" />
              <stop offset="100%" stopColor="#EBD8B5" />
            </linearGradient>
          </defs>
          <rect width="800" height="600" fill="url(#saSky)" />
          <rect x="24" y="24" width="752" height="552" rx="6" stroke="#366270" strokeOpacity="0.38" strokeWidth="1.6" />
          {/* Turquoise cove & sandy beach */}
          <path d="M24 275C220 250 560 250 776 280V400H24V275Z" fill="#4BA3B5" />
          <path d="M24 360C220 330 560 330 776 365V576H24V360Z" fill="#EFE0BE" />
          {/* Wooden seaside sorting table / driftwood stand of matched sandals & seaside treasures */}
          <rect x="130" y="346" width="540" height="28" rx="8" fill="#A6794F" stroke="#4D3622" strokeWidth="2.8" />
          <rect x="180" y="374" width="26" height="126" fill="#8C623C" stroke="#4D3622" strokeWidth="2.4" />
          <rect x="594" y="374" width="26" height="126" fill="#8C623C" stroke="#4D3622" strokeWidth="2.4" />
          {/* Neatly matched colorful flip-flop pairs & starfish */}
          {[
            [200, '#EE7F73'], [320, '#F6C85F'], [440, '#69C6B8'], [560, '#E66BA2'],
          ].map(([x, col]) => (
            <g key={String(x)} transform={`translate(${x}, 318)`}>
              <ellipse cx="0" cy="0" rx="22" ry="12" fill={String(col)} stroke="#2C3E4A" strokeWidth="2.2" />
              <ellipse cx="32" cy="0" rx="22" ry="12" fill={String(col)} stroke="#2C3E4A" strokeWidth="2.2" />
              <path d="M-8 -4L4 0L-8 4M24 -4L36 0L24 4" stroke="#FFF8EB" strokeWidth="2.2" strokeLinecap="round" />
            </g>
          ))}
          {/* Decorative seashell bunting overhead */}
          <path d="M80 124C260 198 540 198 720 124" stroke="#F8F1E1" strokeWidth="2.5" strokeDasharray="6 6" />
          {[180, 290, 400, 510, 620].map((x, idx) => (
            <circle key={x} cx={x} cy={156 + (idx === 2 ? 12 : idx % 2 === 1 ? 6 : -6)} r="14" fill={['#EE7F73', '#F6C85F', '#69C6B8', '#F29A52', '#E66BA2'][idx]} stroke="#FFF8EB" strokeWidth="2" />
          ))}
        </svg>
      );

    case 'sirene-fete':
      return (
        <svg viewBox="0 0 800 600" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label={alt} className={className}>
          <defs>
            <linearGradient id="sfNight" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1B3C59" />
              <stop offset="65%" stopColor="#2E6B84" />
              <stop offset="100%" stopColor="#E6C99E" />
            </linearGradient>
          </defs>
          <rect width="800" height="600" fill="url(#sfNight)" />
          <rect x="24" y="24" width="752" height="552" rx="6" stroke="#F6E5BE" strokeOpacity="0.4" strokeWidth="1.6" />
          {/* Crescent moon & golden musical notes */}
          <path d="M168 92C142 104 134 138 152 162C170 186 204 190 226 172C194 176 164 148 168 92Z" fill="#FCEBB8" />
          <g fill="#F8D477">
            <circle cx="320" cy="142" r="9" />
            <rect x="326" y="102" width="4" height="40" />
            <circle cx="430" cy="118" r="9" />
            <rect x="436" y="78" width="4" height="40" />
            <circle cx="540" cy="148" r="9" />
            <rect x="546" y="108" width="4" height="40" />
          </g>
          {/* Glowing shoreline lanterns */}
          {[140, 290, 440, 590, 680].map((x, idx) => (
            <g key={x} transform={`translate(${x}, ${360 + (idx % 2) * 18})`}>
              <circle cx="0" cy="0" r="34" fill="#FBE29D" fillOpacity="0.28" />
              <circle cx="0" cy="0" r="14" fill={['#EE7F73', '#F6C85F', '#69C6B8', '#F29A52', '#E66BA2'][idx]} stroke="#FFF6DF" strokeWidth="2.2" />
            </g>
          ))}
          {/* Shimmering moonlit water reflection */}
          <path d="M24 446C180 422 360 468 540 442C650 426 720 448 776 438V576H24V446Z" fill="#205268" />
          <path d="M240 498H560M280 526H520M330 552H470" stroke="#FCEBB8" strokeOpacity="0.65" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );

    case 'sirene-sylvette':
      return (
        <SylvetteThemedPlate
          id="sirene-syl"
          alt={alt}
          className={className}
          theme={{
            bgTop: '#1A3E57',
            bgBottom: '#2F6E82',
            glow: '#FCEBB8',
            frame: '#C7ECEE',
            branch: '#B89E7E',
            owlFill: '#F6EFE2',
            wingFill: '#B6C9CA',
            accent: '#F6C85F',
            ornament: (
              <g>
                <circle cx="650" cy="112" r="44" fill="#FCEBB8" fillOpacity="0.88" />
                <ellipse cx="256" cy="402" rx="22" ry="10" fill="#EE7F73" stroke="#243D4D" strokeWidth="2" />
                <ellipse cx="526" cy="404" rx="22" ry="10" fill="#69C6B8" stroke="#243D4D" strokeWidth="2" />
              </g>
            ),
          }}
        />
      );

    /* ==================== TALE 10: LE POIRIER DE JACQUELINE ==================== */
    case 'jacqueline-marche':
      return (
        <svg viewBox="0 0 800 600" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label={alt} className={className}>
          <defs>
            <linearGradient id="jmSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#DCEEF5" />
              <stop offset="100%" stopColor="#FAF2E1" />
            </linearGradient>
          </defs>
          <rect width="800" height="600" fill="url(#jmSky)" />
          <rect x="24" y="24" width="752" height="552" rx="6" stroke="#9B835E" strokeOpacity="0.4" strokeWidth="1.6" />
          {/* Striped French market canopy */}
          <g transform="translate(96, 128)">
            <rect x="0" y="0" width="608" height="96" rx="10" fill="#FAF4E6" stroke="#6E4E34" strokeWidth="2.8" />
            {[0, 120, 240, 360, 480].map((x) => (
              <rect key={x} x={x} y="0" width="60" height="96" fill="#D46A4C" fillOpacity="0.85" />
            ))}
            <line x1="36" y1="96" x2="36" y2="326" stroke="#7A5638" strokeWidth="10" />
            <line x1="572" y1="96" x2="572" y2="326" stroke="#7A5638" strokeWidth="10" />
          </g>
          {/* Wooden market counter & wicker baskets of golden pears, butter & cloth */}
          <rect x="114" y="388" width="572" height="30" rx="6" fill="#B58250" stroke="#593B22" strokeWidth="2.6" />
          <rect x="144" y="418" width="512" height="118" fill="#D9B486" stroke="#593B22" strokeWidth="2.4" />
          {[220, 400, 580].map((cx, i) => (
            <g key={cx} transform={`translate(${cx - 64}, 312)`}>
              <path d="M12 36H116L104 76H24L12 36Z" fill="#C99655" stroke="#593B22" strokeWidth="2.4" />
              <circle cx="44" cy="30" r="16" fill={i === 0 ? '#E3B94B' : i === 1 ? '#F7E29C' : '#85A866'} stroke="#593B22" strokeWidth="2" />
              <circle cx="72" cy="26" r="17" fill={i === 0 ? '#D9A63B' : i === 1 ? '#F3D278' : '#739655'} stroke="#593B22" strokeWidth="2" />
              <circle cx="92" cy="32" r="15" fill={i === 0 ? '#E3B94B' : i === 1 ? '#F7E29C' : '#85A866'} stroke="#593B22" strokeWidth="2" />
            </g>
          ))}
        </svg>
      );

    case 'jacqueline-nuages':
      return (
        <svg viewBox="0 0 800 600" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label={alt} className={className}>
          <defs>
            <linearGradient id="jnSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#9BC4DA" />
              <stop offset="68%" stopColor="#E6F0F2" />
              <stop offset="100%" stopColor="#B8C996" />
            </linearGradient>
          </defs>
          <rect width="800" height="600" fill="url(#jnSky)" />
          <rect x="24" y="24" width="752" height="552" rx="6" stroke="#6B8364" strokeOpacity="0.4" strokeWidth="1.6" />
          {/* Dreamy storybook clouds */}
          <g fill="#FFFDF8" fillOpacity="0.92">
            <circle cx="195" cy="146" r="46" />
            <circle cx="246" cy="134" r="56" />
            <circle cx="304" cy="150" r="42" />
            <circle cx="520" cy="118" r="44" />
            <circle cx="576" cy="108" r="54" />
            <circle cx="634" cy="126" r="38" />
          </g>
          {/* Country meadow & winding lane */}
          <path d="M24 396C220 358 580 358 776 398V576H24V396Z" fill="#95AF72" />
          <path d="M295 576C340 486 385 450 412 372C440 450 495 495 560 576H295Z" fill="#E8D7B4" />
          {/* Little floating ribbon, butter pat & wildflowers showing comic distraction */}
          <path d="M244 300C286 270 330 318 378 280C418 248 456 276 498 244" stroke="#D9684B" strokeWidth="4" strokeLinecap="round" strokeDasharray="10 8" />
          <g transform="translate(352, 344)">
            <path d="M18 38H88L78 82H28L18 38Z" fill="#C99655" stroke="#5A3C22" strokeWidth="2.4" />
            <path d="M28 38C32 4 74 4 78 38" stroke="#5A3C22" strokeWidth="2.8" fill="none" />
          </g>
        </svg>
      );

    case 'jacqueline-conseils':
      return (
        <svg viewBox="0 0 800 600" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label={alt} className={className}>
          <defs>
            <linearGradient id="jcBg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F5E8D0" />
              <stop offset="100%" stopColor="#E4CFAF" />
            </linearGradient>
          </defs>
          <rect width="800" height="600" fill="url(#jcBg)" />
          <rect x="24" y="24" width="752" height="552" rx="6" stroke="#8C6A48" strokeOpacity="0.4" strokeWidth="1.6" />
          {/* Sunlit country kitchen window with flowering pear twig outside */}
          <rect x="110" y="96" width="236" height="224" rx="8" fill="#DCEEF5" stroke="#7E593A" strokeWidth="10" />
          <line x1="228" y1="96" x2="228" y2="320" stroke="#7E593A" strokeWidth="6" />
          <line x1="110" y1="208" x2="346" y2="208" stroke="#7E593A" strokeWidth="6" />
          {/* Warm wooden table with teapot, cups & comic empty basket */}
          <rect x="76" y="408" width="648" height="32" rx="6" fill="#AE7C4B" stroke="#4D331E" strokeWidth="2.6" />
          <g transform="translate(460, 294)">
            <ellipse cx="76" cy="86" rx="54" ry="38" fill="#D56C4D" stroke="#4D331E" strokeWidth="2.5" />
            <path d="M126 76C152 68 154 102 126 104" stroke="#4D331E" strokeWidth="4" fill="none" />
            <path d="M24 84L4 62" stroke="#D56C4D" strokeWidth="10" strokeLinecap="round" />
            <circle cx="76" cy="46" r="14" fill="#E3B94B" stroke="#4D331E" strokeWidth="2.2" />
          </g>
          {/* Floating gentle advice speech bubbles */}
          <g fill="#FFFDF7" stroke="#9C7A56" strokeWidth="2.2">
            <rect x="424" y="102" width="224" height="68" rx="22" />
            <rect x="478" y="192" width="196" height="58" rx="20" />
          </g>
          <path d="M462 136H610M512 220H642" stroke="#B69978" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case 'jacqueline-recolte':
      return (
        <svg viewBox="0 0 800 600" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label={alt} className={className}>
          <defs>
            <linearGradient id="jrSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F5DE9F" />
              <stop offset="100%" stopColor="#FBF3E2" />
            </linearGradient>
          </defs>
          <rect width="800" height="600" fill="url(#jrSky)" />
          <rect x="24" y="24" width="752" height="552" rx="6" stroke="#9C7C46" strokeOpacity="0.4" strokeWidth="1.6" />
          <circle cx="650" cy="128" r="58" fill="#F8D26E" fillOpacity="0.7" />
          {/* Grand golden pear tree */}
          <path d="M358 290C362 390 344 468 318 520H482C456 468 438 390 442 290Z" fill="#7D5435" stroke="#452D1C" strokeWidth="3" />
          <circle cx="400" cy="212" r="148" fill="#7E9C60" stroke="#4D6638" strokeWidth="2.8" />
          <circle cx="276" cy="242" r="96" fill="#8EAD6D" stroke="#4D6638" strokeWidth="2.4" />
          <circle cx="524" cy="242" r="96" fill="#6F8C52" stroke="#4D6638" strokeWidth="2.4" />
          {/* Ripe golden pears & ivory pear blossoms */}
          {[
            [316, 178], [412, 146], [492, 198], [268, 260], [362, 248], [456, 268], [540, 258],
          ].map(([cx, cy]) => (
            <g key={`${cx}-${cy}`} transform={`translate(${cx}, ${cy})`}>
              <path d="M0 -14C10 -12 16 4 14 14C12 24 -12 24 -14 14C-16 4 -10 -12 0 -14Z" fill="#E8BD46" stroke="#6E4E1E" strokeWidth="2" />
            </g>
          ))}
          {[
            [244, 194], [352, 128], [456, 134], [568, 202], [312, 294], [496, 304],
          ].map(([cx, cy]) => (
            <circle key={`b-${cx}-${cy}`} cx={cx} cy={cy} r="9" fill="#FFFDF6" stroke="#E3B94B" strokeWidth="2" />
          ))}
          <path d="M24 494C220 462 580 462 776 494V576H24V494Z" fill="#92AC6F" />
        </svg>
      );

    case 'jacqueline-sylvette':
      return (
        <SylvetteThemedPlate
          id="jacq-syl"
          alt={alt}
          className={className}
          theme={{
            bgTop: '#567154',
            bgBottom: '#8BA274',
            glow: '#FBE3A2',
            frame: '#F8EED8',
            branch: '#7B5436',
            owlFill: '#F7F0E3',
            wingFill: '#C7B090',
            accent: '#E3B94B',
            ornament: (
              <g>
                <circle cx="212" cy="396" r="14" fill="#E8BD46" stroke="#5A3F1A" strokeWidth="2" />
                <circle cx="536" cy="392" r="13" fill="#FFFDF6" stroke="#E3B94B" strokeWidth="2" />
                <circle cx="574" cy="378" r="10" fill="#FFFDF6" stroke="#E3B94B" strokeWidth="2" />
              </g>
            ),
          }}
        />
      );

    /* ==================== TALE 11: LA PLUME MAGIQUE ==================== */
    case 'plume-rencontre':
      return (
        <svg viewBox="0 0 800 600" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label={alt} className={className}>
          <defs>
            <linearGradient id="prSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#9BB9D8" />
              <stop offset="100%" stopColor="#F4E6CF" />
            </linearGradient>
          </defs>
          <rect width="800" height="600" fill="url(#prSky)" />
          <rect x="24" y="24" width="752" height="552" rx="6" stroke="#7D8FA8" strokeOpacity="0.4" strokeWidth="1.6" />
          {/* Radiant golden-white magic feather floating across breezy morning hills */}
          <ellipse cx="408" cy="248" rx="188" ry="88" fill="#FBE8A6" fillOpacity="0.34" />
          <g transform="translate(216, 152) rotate(-14 190 96)">
            <path d="M24 128C118 42 268 18 378 58C318 134 182 174 24 128Z" fill="#FFF9EA" stroke="#C89B42" strokeWidth="3" />
            <path d="M6 138C124 98 256 76 376 58" stroke="#D9A63B" strokeWidth="4" strokeLinecap="round" />
            <path d="M126 98L148 56M194 84L218 42M262 72L284 40M156 108L188 134M236 96L266 118" stroke="#E6C36E" strokeWidth="2.2" strokeLinecap="round" />
          </g>
          {/* Rolling morning hills & wind swirls */}
          <path d="M24 416C200 356 420 434 776 382V576H24V416Z" fill="#8CA89A" />
          <path d="M24 474C240 432 520 462 776 446V576H24V474Z" fill="#6F8C84" />
          <path d="M98 260C156 232 198 274 246 250M548 312C604 286 654 322 706 296" stroke="#FFF9EA" strokeOpacity="0.7" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case 'plume-neige':
      return (
        <svg viewBox="0 0 800 600" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label={alt} className={className}>
          <defs>
            <linearGradient id="pnSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#26476A" />
              <stop offset="58%" stopColor="#6D97B8" />
              <stop offset="100%" stopColor="#DCEBF2" />
            </linearGradient>
          </defs>
          <rect width="800" height="600" fill="url(#pnSky)" />
          <rect x="24" y="24" width="752" height="552" rx="6" stroke="#CBE3EE" strokeOpacity="0.4" strokeWidth="1.6" />
          {/* Northern aurora ribbon */}
          <path d="M68 170C188 78 336 206 490 120C604 58 690 122 740 144" stroke="#8CE0C5" strokeOpacity="0.58" strokeWidth="26" strokeLinecap="round" />
          <path d="M110 194C228 110 368 228 518 148C618 96 688 146 726 164" stroke="#F8E29D" strokeOpacity="0.4" strokeWidth="12" strokeLinecap="round" />
          {/* Snowy arctic peaks & plains */}
          <polygon points="40,420 218,244 388,420" fill="#BFD7E6" />
          <polygon points="330,420 538,224 756,420" fill="#A4C2D8" />
          <path d="M24 412C220 374 580 374 776 416V576H24V412Z" fill="#F4F9FC" />
          {/* Shimmering feather gliding across snow */}
          <g transform="translate(278, 224) rotate(-8)">
            <path d="M0 44C76 6 166 0 236 22C194 64 102 82 0 44Z" fill="#FFF9EA" stroke="#E0B24C" strokeWidth="2.8" />
            <path d="M-8 48C74 32 156 24 234 22" stroke="#E0B24C" strokeWidth="3.2" strokeLinecap="round" />
          </g>
        </svg>
      );

    case 'plume-desert':
      return (
        <svg viewBox="0 0 800 600" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label={alt} className={className}>
          <defs>
            <linearGradient id="pdSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F2B86B" />
              <stop offset="65%" stopColor="#F8DB9B" />
              <stop offset="100%" stopColor="#E49E52" />
            </linearGradient>
          </defs>
          <rect width="800" height="600" fill="url(#pdSky)" />
          <rect x="24" y="24" width="752" height="552" rx="6" stroke="#9E5E2E" strokeOpacity="0.4" strokeWidth="1.6" />
          <circle cx="624" cy="138" r="62" fill="#FFF1C2" fillOpacity="0.88" />
          {/* Sweeping desert dunes */}
          <path d="M24 358C178 296 322 362 508 320C632 292 710 320 776 344V576H24V358Z" fill="#DF954B" />
          <path d="M24 446C220 388 456 462 776 404V576H24V446Z" fill="#C9763B" />
          {/* Oasis palm silhouettes on left */}
          <g transform="translate(116, 314)" stroke="#6E4427" strokeWidth="4" strokeLinecap="round">
            <path d="M36 124C40 84 48 56 54 34" />
            <path d="M54 34C28 24 14 34 8 46M54 34C78 20 96 30 104 44M54 34C48 12 66 8 82 14" stroke="#4D7856" strokeWidth="5" />
          </g>
          {/* Floating feather soaring in warm winds */}
          <g transform="translate(274, 174) rotate(10)">
            <path d="M0 44C78 4 172 0 244 24C202 68 106 86 0 44Z" fill="#FFF9EA" stroke="#C98A32" strokeWidth="2.8" />
            <path d="M-8 48C76 32 162 24 242 24" stroke="#C98A32" strokeWidth="3.2" strokeLinecap="round" />
          </g>
        </svg>
      );

    case 'plume-retour':
      return (
        <svg viewBox="0 0 800 600" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label={alt} className={className}>
          <defs>
            <linearGradient id="ptSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#35527A" />
              <stop offset="55%" stopColor="#8E7CA3" />
              <stop offset="100%" stopColor="#F0B98C" />
            </linearGradient>
          </defs>
          <rect width="800" height="600" fill="url(#ptSky)" />
          <rect x="24" y="24" width="752" height="552" rx="6" stroke="#F6DEC2" strokeOpacity="0.4" strokeWidth="1.6" />
          {/* Patchwork twilight hills & glowing village roofs */}
          <path d="M24 398C220 342 560 348 776 392V576H24V398Z" fill="#5D746A" />
          <path d="M24 468C240 426 520 434 776 472V576H24V468Z" fill="#3E5450" />
          {[180, 326, 488, 600].map((x, idx) => (
            <g key={x} transform={`translate(${x}, ${408 + (idx % 2) * 18})`}>
              <polygon points="34,0 0,28 68,28" fill="#A6533E" />
              <rect x="8" y="28" width="52" height="38" fill="#E8D6BC" />
              <rect x="26" y="40" width="16" height="16" fill="#FCE38E" />
            </g>
          ))}
          {/* Glowing star trail arching home */}
          <path d="M110 144C260 220 470 110 668 238" stroke="#FCE8A6" strokeWidth="3" strokeDasharray="8 10" strokeLinecap="round" />
          {[160, 290, 420, 560].map((x, i) => (
            <circle key={x} cx={x} cy={176 - (i % 2) * 24} r="5" fill="#FFF4C8" />
          ))}
        </svg>
      );

    case 'plume-sylvette':
      return (
        <SylvetteThemedPlate
          id="plume-syl"
          alt={alt}
          className={className}
          theme={{
            bgTop: '#26466B',
            bgBottom: '#5D7CA1',
            glow: '#FCE9A8',
            frame: '#DDECF5',
            branch: '#8F6A48',
            owlFill: '#F7F2E8',
            wingFill: '#B6C4D4',
            accent: '#F5C95B',
            ornament: (
              <g>
                <path d="M84 128C220 56 380 156 540 96C620 66 688 98 724 118" stroke="#8CE0C5" strokeOpacity="0.45" strokeWidth="18" strokeLinecap="round" />
                <path d="M178 338C212 318 248 314 274 326C252 344 214 352 178 338Z" fill="#FFF9EA" stroke="#E0B24C" strokeWidth="2" />
              </g>
            ),
          }}
        />
      );

    /* ==================== TALE 12: NIÑO SAMIK ==================== */
    case 'samik-silence':
      return (
        <svg viewBox="0 0 800 600" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label={alt} className={className}>
          <defs>
            <linearGradient id="ssSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#6E9EB4" />
              <stop offset="100%" stopColor="#CBE0E4" />
            </linearGradient>
          </defs>
          <rect width="800" height="600" fill="#B86B49" />
          <rect x="24" y="24" width="752" height="552" rx="6" stroke="#F0D7B4" strokeOpacity="0.4" strokeWidth="1.6" />
          {/* Carved Andean wooden window looking out at misty green Andes */}
          <rect x="172" y="76" width="456" height="336" rx="6" fill="url(#ssSky)" stroke="#5E3520" strokeWidth="14" />
          <polygon points="180,404 330,214 480,404" fill="#3B6E5C" />
          <polygon points="366,404 510,190 622,404" fill="#2A5448" />
          <line x1="400" y1="76" x2="400" y2="412" stroke="#5E3520" strokeWidth="8" />
          <line x1="172" y1="244" x2="628" y2="244" stroke="#5E3520" strokeWidth="8" />
          {/* Empty window sill with a single fallen blue feather */}
          <rect x="148" y="408" width="504" height="28" rx="4" fill="#7D492A" stroke="#452514" strokeWidth="3" />
          <path d="M352 404C386 384 426 382 454 396C430 412 386 416 352 404Z" fill="#3BA4D8" stroke="#1E5D82" strokeWidth="2" />
          {/* Woven Andean textile geometric border along bottom */}
          <path d="M40 520L80 484L120 520L160 484L200 520L240 484L280 520L320 484L360 520L400 484L440 520L480 484L520 520L560 484L600 520L640 484L680 520L720 484L760 520" stroke="#E8B044" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'samik-animaux':
      return (
        <svg viewBox="0 0 800 600" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label={alt} className={className}>
          <defs>
            <linearGradient id="smnSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#4F97B2" />
              <stop offset="100%" stopColor="#D7E7DB" />
            </linearGradient>
          </defs>
          <rect width="800" height="600" fill="url(#smnSky)" />
          <rect x="24" y="24" width="752" height="552" rx="6" stroke="#2D574A" strokeOpacity="0.38" strokeWidth="1.6" />
          {/* Terraced Andean valley */}
          <polygon points="24,352 240,148 456,352" fill="#2D6655" />
          <polygon points="348,352 586,126 776,352" fill="#215244" />
          <path d="M24 344C240 314 560 314 776 346V576H24V344Z" fill="#639368" />
          <path d="M24 438C250 404 540 404 776 440V576H24V438Z" fill="#46754F" />
          {/* Singing mountain birds & gentle woodland creatures sharing melodies */}
          {[
            [216, 286, '#E8B044'], [404, 242, '#D95D42'], [582, 276, '#3BA4D8'],
          ].map(([x, y, col]) => (
            <g key={String(x)} transform={`translate(${x}, ${y})`}>
              <ellipse cx="0" cy="0" rx="28" ry="18" fill={String(col)} stroke="#24332C" strokeWidth="2.4" />
              <circle cx="24" cy="-10" r="12" fill={String(col)} stroke="#24332C" strokeWidth="2.2" />
              <polygon points="35,-12 48,-8 35,-4" fill="#F6C85F" />
              <path d="M56 -24C68 -32 76 -26 82 -34" stroke="#FFF6D6" strokeWidth="3" strokeLinecap="round" />
            </g>
          ))}
          {/* Andean pond with little green singing frog */}
          <ellipse cx="402" cy="496" rx="146" ry="44" fill="#3B8DA6" stroke="#245B6E" strokeWidth="3" />
          <ellipse cx="402" cy="482" rx="26" ry="18" fill="#77B858" stroke="#284A24" strokeWidth="2.4" />
          <circle cx="392" cy="470" r="5" fill="#FFF8E6" />
          <circle cx="412" cy="470" r="5" fill="#FFF8E6" />
        </svg>
      );

    case 'samik-potiers':
      return (
        <svg viewBox="0 0 800 600" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label={alt} className={className}>
          <defs>
            <linearGradient id="spBg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#4F2D22" />
              <stop offset="100%" stopColor="#854B34" />
            </linearGradient>
          </defs>
          <rect width="800" height="600" fill="url(#spBg)" />
          <rect x="24" y="24" width="752" height="552" rx="6" stroke="#F0CFA2" strokeOpacity="0.38" strokeWidth="1.6" />
          {/* Warm pottery hearth glow */}
          <circle cx="400" cy="240" r="190" fill="#F2B45C" fillOpacity="0.24" />
          {/* Workshop clay bench */}
          <rect x="76" y="388" width="648" height="34" rx="6" fill="#A66B42" stroke="#3E2014" strokeWidth="3" />
          <rect x="116" y="422" width="568" height="122" fill="#7A482A" stroke="#3E2014" strokeWidth="2.5" />
          {/* Three Chorrera Ecuadorian terracotta whistling vessels (botellas silbadoras) */}
          {[
            [218, 266, '#C9633C'], [400, 242, '#D97C45'], [582, 268, '#B85434'],
          ].map(([cx, cy, fill], i) => (
            <g key={String(cx)} transform={`translate(${cx}, ${cy})`}>
              <ellipse cx="0" cy="76" rx="54" ry="48" fill={String(fill)} stroke="#3A1D12" strokeWidth="3" />
              {/* Bridge handle & bird-shaped whistle spout */}
              <path d="M-26 34V-2C-26 -24 26 -24 26 -2V34" stroke={String(fill)} strokeWidth="14" strokeLinecap="round" fill="none" />
              <path d="M-26 34V-2C-26 -24 26 -24 26 -2V34" stroke="#3A1D12" strokeWidth="2.5" strokeLinecap="round" fill="none" />
              <circle cx="-26" cy="-14" r="14" fill="#E8B044" stroke="#3A1D12" strokeWidth="2.4" />
              <polygon points="-40,-16 -52,-12 -40,-8" fill="#F6D072" />
              {/* Engraved pre-Columbian chevron motif */}
              <path d="M-38 76L-18 62L0 76L18 62L38 76" stroke="#F5DFBA" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              {i === 1 && <path d="M-44 -36C-34 -52 -16 -52 -6 -36" stroke="#FCE394" strokeWidth="3" strokeLinecap="round" />}
            </g>
          ))}
        </svg>
      );

    case 'samik-chant':
      return (
        <svg viewBox="0 0 800 600" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label={alt} className={className}>
          <defs>
            <linearGradient id="schSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3B8EB0" />
              <stop offset="68%" stopColor="#A9D5DE" />
              <stop offset="100%" stopColor="#EBC67E" />
            </linearGradient>
          </defs>
          <rect width="800" height="600" fill="url(#schSky)" />
          <rect x="24" y="24" width="752" height="552" rx="6" stroke="#FFF4D8" strokeOpacity="0.45" strokeWidth="1.6" />
          <circle cx="152" cy="126" r="54" fill="#FCE292" />
          {/* Green Andean ridge */}
          <path d="M24 388C220 318 560 320 776 388V576H24V388Z" fill="#3B7A5E" />
          {/* Radiant blue songbird soaring freely through golden musical ribbons */}
          <path d="M168 418C276 310 384 358 492 224C554 148 634 140 706 116" stroke="#FFF2BE" strokeWidth="4" strokeDasharray="8 8" strokeLinecap="round" />
          <g transform="translate(502, 166) rotate(-14)">
            <ellipse cx="0" cy="0" rx="44" ry="26" fill="#2D9CDB" stroke="#164A6B" strokeWidth="3" />
            <path d="M-12 -16C-44 -66 26 -72 22 -14" fill="#56CCF2" stroke="#164A6B" strokeWidth="2.8" />
            <circle cx="38" cy="-12" r="18" fill="#2D9CDB" stroke="#164A6B" strokeWidth="2.8" />
            <polygon points="56,-14 74,-8 56,-2" fill="#F6C85F" stroke="#164A6B" strokeWidth="2" />
            <circle cx="44" cy="-16" r="3.5" fill="#142938" />
          </g>
          {/* Terracotta whistling vessel pouring water-notes below */}
          <g transform="translate(226, 378)">
            <ellipse cx="0" cy="72" rx="54" ry="44" fill="#C9633C" stroke="#3D1F13" strokeWidth="3" />
            <path d="M-24 32V0C-24 -20 24 -20 24 0V32" stroke="#C9633C" strokeWidth="13" fill="none" />
            <path d="M-36 72L-18 58L0 72L18 58L36 72" stroke="#F6DFB8" strokeWidth="3" strokeLinecap="round" />
          </g>
          {/* Floating golden musical notes */}
          <g fill="#FFF2BE">
            <circle cx="316" cy="316" r="10" />
            <rect x="323" y="274" width="4" height="42" />
            <circle cx="394" cy="272" r="10" />
            <rect x="401" y="230" width="4" height="42" />
          </g>
        </svg>
      );

    case 'samik-sylvette':
      return (
        <SylvetteThemedPlate
          id="samik-syl"
          alt={alt}
          className={className}
          theme={{
            bgTop: '#1E4C47',
            bgBottom: '#326A63',
            glow: '#F7D272',
            frame: '#E8B044',
            branch: '#A6643C',
            owlFill: '#F6EDE0',
            wingFill: '#C49A78',
            accent: '#E8B044',
            ornament: (
              <g>
                <path d="M40 536L80 504L120 536L160 504L200 536L240 504L280 536L320 504L360 536L400 504L440 536L480 504L520 536L560 504L600 536L640 504L680 536L720 504L760 536" stroke="#E8B044" strokeOpacity="0.65" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
                <ellipse cx="242" cy="390" rx="22" ry="18" fill="#C9633C" stroke="#3B1E12" strokeWidth="2.2" />
              </g>
            ),
          }}
        />
      );
  }
}

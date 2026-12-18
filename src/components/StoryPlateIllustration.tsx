import { CustomPlateId } from '../data/illustratedStories';
import { Part2PlateId, StoryPlateIllustrationPart2 } from './StoryPlateIllustrationPart2';
import { Part3PlateId, StoryPlateIllustrationPart3 } from './StoryPlateIllustrationPart3';

const PART2_PLATES: ReadonlySet<string> = new Set<Part2PlateId>([
  'lili-amis',
  'lili-fuite',
  'lili-retrouvailles',
  'lili-sylvette',
  'sirene-montagne',
  'sirene-chatpoisson',
  'sirene-atelier',
  'sirene-fete',
  'sirene-sylvette',
  'jacqueline-marche',
  'jacqueline-nuages',
  'jacqueline-conseils',
  'jacqueline-recolte',
  'jacqueline-sylvette',
  'plume-rencontre',
  'plume-neige',
  'plume-desert',
  'plume-retour',
  'plume-sylvette',
  'samik-silence',
  'samik-animaux',
  'samik-potiers',
  'samik-chant',
  'samik-sylvette',
]);

const PART3_PLATES: ReadonlySet<string> = new Set<Part3PlateId>([
  'sapin-vent',
  'sapin-refus',
  'sapin-abri',
  'sapin-hiver',
  'ciel-bas',
  'ciel-conseil',
  'ciel-poussee',
  'ciel-etoiles',
  'souris-tribu',
  'souris-chat',
  'souris-ruse',
  'souris-fete',
  'moufette-mamie',
  'moufette-sentier',
  'moufette-nature',
  'moufette-retour',
  'secrets-grenouille',
  'secrets-poisson',
  'secrets-arcenciel',
  'secrets-sourires',
  'simbi-riviere',
  'simbi-clef',
  'simbi-secheresse',
  'simbi-partage',
  'haches-chute',
  'haches-or',
  'haches-argent',
  'haches-verite',
  'castor-chantier',
  'castor-orage',
  'castor-tristesse',
  'castor-rebatir',
]);

interface StoryPlateIllustrationProps {
  plateId: CustomPlateId;
  alt: string;
  className?: string;
}

export function StoryPlateIllustration({
  plateId,
  alt,
  className = 'w-full h-full',
}: StoryPlateIllustrationProps) {
  if (PART2_PLATES.has(plateId)) {
    return (
      <StoryPlateIllustrationPart2
        plateId={plateId as Part2PlateId}
        alt={alt}
        className={className}
      />
    );
  }

  if (PART3_PLATES.has(plateId)) {
    return (
      <StoryPlateIllustrationPart3
        plateId={plateId as Part3PlateId}
        alt={alt}
        className={className}
      />
    );
  }

  switch (plateId) {
    case 'masha-cabane':
      return (
        <svg viewBox="0 0 800 600" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label={alt} className={className}>
          <defs>
            <linearGradient id="mcBg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3B2B22" />
              <stop offset="100%" stopColor="#5D4433" />
            </linearGradient>
            <radialGradient id="mcWindow" cx="50%" cy="38%" r="42%">
              <stop offset="0%" stopColor="#F5D38E" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#5D4433" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="800" height="600" fill="url(#mcBg)" />
          <rect width="800" height="600" fill="url(#mcWindow)" />
          {/* Log wall horizontal planks */}
          <g stroke="#2B1E17" strokeOpacity="0.45" strokeWidth="2">
            {[70, 125, 180, 235, 290, 345, 400].map((y) => (
              <line key={y} x1="24" y1={y} x2="776" y2={y} />
            ))}
          </g>
          <rect x="24" y="24" width="752" height="552" rx="6" stroke="#E5C896" strokeOpacity="0.35" strokeWidth="1.5" />
          {/* Carved Russian cabin window showing birch trees outside */}
          <rect x="276" y="88" width="248" height="202" rx="4" fill="#D9E4D8" stroke="#8C5D34" strokeWidth="10" />
          <g fill="#F4F1E8" stroke="#4D5E4C" strokeWidth="1.5">
            <rect x="314" y="94" width="16" height="190" />
            <rect x="466" y="94" width="18" height="190" />
            <circle cx="385" cy="145" r="34" fill="#A6BE98" stroke="none" />
            <circle cx="430" cy="160" r="28" fill="#8AA67E" stroke="none" />
          </g>
          <line x1="400" y1="88" x2="400" y2="290" stroke="#8C5D34" strokeWidth="6" />
          <line x1="276" y1="188" x2="524" y2="188" stroke="#8C5D34" strokeWidth="6" />
          {/* Rustic wooden cabin table */}
          <rect x="80" y="388" width="640" height="32" rx="4" fill="#A06B3E" stroke="#362418" strokeWidth="2.5" />
          <rect x="130" y="420" width="28" height="156" fill="#7D502B" stroke="#362418" strokeWidth="2" />
          <rect x="642" y="420" width="28" height="156" fill="#7D502B" stroke="#362418" strokeWidth="2" />
          {/* Samovar, honey pot & warm baked pirozhki platter */}
          <g transform="translate(220, 278)">
            <ellipse cx="48" cy="108" rx="34" ry="8" fill="#C98A32" stroke="#362418" strokeWidth="2" />
            <path d="M22 44C16 74 24 102 48 102C72 102 80 74 74 44H22Z" fill="#DFA248" stroke="#362418" strokeWidth="2.2" />
            <rect x="36" y="18" width="24" height="26" fill="#C98A32" stroke="#362418" strokeWidth="2" />
            <path d="M20 52C6 56 6 82 22 84M76 52C90 56 90 82 74 84" stroke="#362418" strokeWidth="2.5" strokeLinecap="round" />
          </g>
          {/* Honey jar */}
          <g transform="translate(495, 314)">
            <rect x="10" y="14" width="66" height="60" rx="18" fill="#E6A93B" stroke="#362418" strokeWidth="2.2" />
            <path d="M12 18C24 6 62 6 74 18Z" fill="#C44D36" stroke="#362418" strokeWidth="2" />
          </g>
          {/* Red patterned kerchief resting beside a basket of buns */}
          <path d="M350 388C365 344 435 344 450 388Z" fill="#E5A24E" stroke="#362418" strokeWidth="2.2" />
          <ellipse cx="400" cy="388" rx="64" ry="12" fill="#C6863E" stroke="#362418" strokeWidth="2.2" />
        </svg>
      );

    case 'masha-souche':
      return (
        <svg viewBox="0 0 800 600" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label={alt} className={className}>
          <defs>
            <linearGradient id="msSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#DDE8DA" />
              <stop offset="100%" stopColor="#B8CCA9" />
            </linearGradient>
          </defs>
          <rect width="800" height="600" fill="url(#msSky)" />
          <rect x="24" y="24" width="752" height="552" rx="6" stroke="#4D6144" strokeOpacity="0.35" strokeWidth="1.5" />
          {/* Silver birch trunks */}
          {[90, 175, 620, 705].map((x, idx) => (
            <g key={x}>
              <rect x={x} y="24" width={idx % 2 === 0 ? 34 : 26} height="430" fill="#F5F2EB" stroke="#44403C" strokeWidth="2" />
              <line x1={x + 4} y1={110 + idx * 25} x2={x + 18} y2={110 + idx * 25} stroke="#44403C" strokeWidth="2.5" strokeLinecap="round" />
              <line x1={x + 10} y1={210 + idx * 18} x2={x + 24} y2={210 + idx * 18} stroke="#44403C" strokeWidth="2" strokeLinecap="round" />
              <line x1={x + 5} y1={310} x2={x + 20} y2={310} stroke="#44403C" strokeWidth="2.2" strokeLinecap="round" />
            </g>
          ))}
          {/* Mossy forest floor & winding path */}
          <path d="M24 415C200 375 590 380 776 418V576H24V415Z" fill="#6B8359" />
          <path d="M290 576C335 485 385 450 415 395C445 450 510 495 570 576H290Z" fill="#D9C6A3" />
          {/* Classic tree stump in center */}
          <g transform="translate(310, 355)">
            <path d="M26 30L10 132H170L154 30H26Z" fill="#7C5638" stroke="#332318" strokeWidth="2.5" strokeLinejoin="round" />
            <ellipse cx="90" cy="30" rx="64" ry="18" fill="#DFC398" stroke="#332318" strokeWidth="2.5" />
            <ellipse cx="90" cy="30" rx="44" ry="11" stroke="#9C7850" strokeWidth="1.5" />
            <ellipse cx="90" cy="30" rx="22" ry="5" stroke="#9C7850" strokeWidth="1.5" />
          </g>
          {/* Woven birch-bark basket with golden pastries & playful voice sound waves */}
          <g transform="translate(328, 224)">
            <path d="M22 48H124L112 136H34L22 48Z" fill="#C9995A" stroke="#3B2918" strokeWidth="2.5" strokeLinejoin="round" />
            <line x1="28" y1="78" x2="118" y2="78" stroke="#8C6230" strokeWidth="2" />
            <line x1="31" y1="108" x2="115" y2="108" stroke="#8C6230" strokeWidth="2" />
            <ellipse cx="52" cy="44" rx="20" ry="14" fill="#E39D42" stroke="#3B2918" strokeWidth="2" />
            <ellipse cx="76" cy="40" rx="22" ry="15" fill="#EBA94E" stroke="#3B2918" strokeWidth="2" />
            <ellipse cx="100" cy="45" rx="18" ry="13" fill="#E39D42" stroke="#3B2918" strokeWidth="2" />
            {/* Sound wave arcs for Masha calling out */}
            <path d="M142 36C156 26 156 8 142 -2M158 46C178 30 178 2 158 -14" stroke="#B6432F" strokeWidth="3" strokeLinecap="round" />
            <path d="M4 36C-10 26 -10 8 4 -2M-12 46C-32 30 -32 2 -12 -14" stroke="#B6432F" strokeWidth="3" strokeLinecap="round" />
          </g>
        </svg>
      );

    case 'masha-village':
      return (
        <svg viewBox="0 0 800 600" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label={alt} className={className}>
          <defs>
            <linearGradient id="mvSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#E6C99E" />
              <stop offset="100%" stopColor="#F5E7CC" />
            </linearGradient>
          </defs>
          <rect width="800" height="600" fill="url(#mvSky)" />
          <rect x="24" y="24" width="752" height="552" rx="6" stroke="#8C5D34" strokeOpacity="0.35" strokeWidth="1.5" />
          {/* Warm sunset sun */}
          <circle cx="400" cy="240" r="76" fill="#F2B95E" fillOpacity="0.6" />
          {/* Rolling village meadow */}
          <path d="M24 385C220 335 580 335 776 385V576H24V385Z" fill="#92A374" />
          {/* Grandparents' Russian timber house */}
          <g transform="translate(230, 180)">
            <rect x="44" y="106" width="252" height="144" fill="#BA8453" stroke="#3B2918" strokeWidth="2.5" />
            <path d="M20 112L170 18L320 112H20Z" fill="#8C4230" stroke="#3B2918" strokeWidth="2.5" strokeLinejoin="round" />
            <rect x="234" y="34" width="28" height="48" fill="#6D4B3B" stroke="#3B2918" strokeWidth="2" />
            <rect x="86" y="142" width="52" height="54" fill="#FBE19C" stroke="#3B2918" strokeWidth="2.5" />
            <rect x="202" y="142" width="52" height="54" fill="#FBE19C" stroke="#3B2918" strokeWidth="2.5" />
            <rect x="150" y="160" width="40" height="90" fill="#6F4427" stroke="#3B2918" strokeWidth="2.5" />
          </g>
          {/* Open wooden garden gate & joyous red ribbon scarf */}
          <g stroke="#4E3522" strokeWidth="4" strokeLinecap="round">
            <line x1="80" y1="450" x2="310" y2="450" />
            <line x1="490" y1="450" x2="720" y2="450" />
            {[110, 160, 210, 260, 540, 590, 640, 690].map((x) => (
              <line key={x} x1={x} y1="422" x2={x} y2="486" />
            ))}
          </g>
          {/* Basket resting open at the gate */}
          <g transform="translate(348, 434)">
            <path d="M12 24H92L82 88H22L12 24Z" fill="#C9995A" stroke="#3B2918" strokeWidth="2.5" />
            <path d="M20 24C40 -8 76 -4 96 16" stroke="#C43E2D" strokeWidth="6" strokeLinecap="round" />
          </g>
        </svg>
      );

    case 'soupe-poulailler':
      return (
        <svg viewBox="0 0 800 600" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label={alt} className={className}>
          <rect width="800" height="600" fill="#EFE4CC" />
          <rect x="24" y="24" width="752" height="552" rx="6" stroke="#7A5A3A" strokeOpacity="0.35" strokeWidth="1.5" />
          {/* Barn sky and Québec farmyard ground */}
          <rect x="24" y="24" width="752" height="330" fill="#D5E3E6" />
          <path d="M24 354H776V576H24V354Z" fill="#B5A479" />
          {/* Wooden Quebec chicken coop */}
          <g transform="translate(96, 146)">
            <rect x="24" y="96" width="246" height="162" fill="#9A6E4B" stroke="#3A281A" strokeWidth="2.5" />
            <path d="M8 98L147 16L286 98H8Z" fill="#6F4C34" stroke="#3A281A" strokeWidth="2.5" strokeLinejoin="round" />
            <rect x="114" y="176" width="66" height="82" fill="#3A281A" />
            <path d="M114 258L74 282H150L180 258H114Z" fill="#C59C6D" stroke="#3A281A" strokeWidth="2" />
          </g>
          {/* Wooden trough filled with bright green broad beans (gourganes) */}
          <g transform="translate(424, 380)">
            <path d="M18 40H234L214 102H38L18 40Z" fill="#8C5B34" stroke="#3A281A" strokeWidth="2.5" strokeLinejoin="round" />
            <g fill="#5C8A3C" stroke="#2D4A1C" strokeWidth="1.8">
              <ellipse cx="70" cy="36" rx="16" ry="10" />
              <ellipse cx="104" cy="30" rx="18" ry="11" />
              <ellipse cx="142" cy="34" rx="17" ry="10" />
              <ellipse cx="176" cy="32" rx="16" ry="10" />
              <ellipse cx="122" cy="44" rx="15" ry="9" />
            </g>
            {/* Falling green beans from pocket */}
            <g fill="#6B9E45" stroke="#2D4A1C" strokeWidth="1.6">
              <ellipse cx="110" cy="-24" rx="10" ry="6" transform="rotate(-20 110 -24)" />
              <ellipse cx="136" cy="-54" rx="10" ry="6" transform="rotate(15 136 -54)" />
              <ellipse cx="124" cy="-90" rx="10" ry="6" transform="rotate(-10 124 -90)" />
            </g>
          </g>
          {/* Curious hen Rouspète approaching the trough */}
          <g transform="translate(360, 260)">
            <ellipse cx="72" cy="84" rx="46" ry="34" fill="#B6552F" stroke="#3A281A" strokeWidth="2.5" />
            <circle cx="110" cy="54" r="22" fill="#B6552F" stroke="#3A281A" strokeWidth="2.5" />
            <path d="M130 50L148 56L130 62Z" fill="#E3A53B" stroke="#3A281A" strokeWidth="2" />
            <path d="M100 34C104 20 116 20 118 34" fill="#C43B2B" stroke="#3A281A" strokeWidth="2" />
            <circle cx="116" cy="50" r="3" fill="#1C1917" />
            <path d="M62 116V142M84 116V142" stroke="#D18E2F" strokeWidth="3.5" strokeLinecap="round" />
          </g>
        </svg>
      );

    case 'soupe-sauvetage':
      return (
        <svg viewBox="0 0 800 600" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label={alt} className={className}>
          <defs>
            <linearGradient id="ssSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#BFD7E0" />
              <stop offset="100%" stopColor="#F4E7C9" />
            </linearGradient>
          </defs>
          <rect width="800" height="600" fill="url(#ssSky)" />
          <rect x="24" y="24" width="752" height="552" rx="6" stroke="#7A5A3A" strokeOpacity="0.35" strokeWidth="1.5" />
          {/* Soft golden clouds */}
          <g fill="#FAF6EE" fillOpacity="0.85">
            <ellipse cx="200" cy="128" rx="76" ry="26" />
            <ellipse cx="585" cy="112" rx="88" ry="28" />
          </g>
          {/* Green meadow & soft golden haystack cushion */}
          <path d="M24 410C240 375 560 375 776 410V576H24V410Z" fill="#89A46B" />
          <path d="M250 470C275 345 525 345 550 470H250Z" fill="#E3BE62" stroke="#5A421E" strokeWidth="2.5" />
          {/* Playful soaring motion arcs in the air */}
          <path d="M180 295C265 165 445 155 560 270" stroke="#1E3A5F" strokeWidth="2.5" strokeDasharray="7 7" strokeOpacity="0.55" />
          {/* Floating red overalls emblem / playful bounce badge & soup ladle */}
          <g transform="translate(345, 165)">
            <circle cx="55" cy="55" r="46" fill="#F9F7F2" stroke="#1E3A5F" strokeWidth="2.5" />
            <path d="M36 42H74L80 78H30L36 42Z" fill="#C44634" stroke="#1C1917" strokeWidth="2" />
            <circle cx="55" cy="30" r="11" fill="#F4C7A1" stroke="#1C1917" strokeWidth="2" />
          </g>
          {/* Giant feather & ladle crossed below */}
          <path d="M170 492C230 450 280 462 320 492" stroke="#B6552F" strokeWidth="6" strokeLinecap="round" />
          <path d="M480 492C530 450 580 462 630 492" stroke="#1E3A5F" strokeWidth="6" strokeLinecap="round" />
        </svg>
      );

    case 'soupe-bol':
      return (
        <svg viewBox="0 0 800 600" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label={alt} className={className}>
          <rect width="800" height="600" fill="#F2E9D8" />
          <rect x="24" y="24" width="752" height="552" rx="6" stroke="#8C6423" strokeOpacity="0.35" strokeWidth="1.5" />
          {/* Rustic wooden table */}
          <rect x="24" y="370" width="752" height="206" fill="#B88B58" />
          <line x1="24" y1="370" x2="776" y2="370" stroke="#5A3E21" strokeWidth="2.5" />
          {/* Radiant golden halo behind bowl */}
          <circle cx="400" cy="275" r="145" fill="#F2CA6B" fillOpacity="0.28" />
          {/* Ceramic bowl of green broad-bean soup */}
          <g transform="translate(245, 290)">
            <path d="M22 48H288C280 132 230 168 155 168C80 168 30 132 22 48Z" fill="#F9F7F2" stroke="#1E3A5F" strokeWidth="3" />
            <ellipse cx="155" cy="48" rx="133" ry="26" fill="#6F9E4A" stroke="#1E3A5F" strokeWidth="3" />
            <g fill="#92BF64" stroke="#365722" strokeWidth="1.6">
              <ellipse cx="106" cy="46" rx="18" ry="8" />
              <ellipse cx="156" cy="42" rx="22" ry="9" />
              <ellipse cx="204" cy="50" rx="17" ry="8" />
              <ellipse cx="134" cy="58" rx="15" ry="7" />
            </g>
            {/* Geometric bowl stripe */}
            <path d="M36 92H274" stroke="#1E3A5F" strokeWidth="2.5" strokeDasharray="8 6" />
          </g>
          {/* Rising joyful steam curls & stars */}
          <g stroke="#8C6423" strokeWidth="2.5" strokeLinecap="round" strokeOpacity="0.72">
            <path d="M342 292C326 242 364 214 348 160" />
            <path d="M400 282C382 228 424 198 404 134" />
            <path d="M458 292C442 242 480 214 464 160" />
          </g>
          <g fill="#E3A43B">
            <circle cx="328" cy="146" r="5" />
            <circle cx="404" cy="108" r="6" />
            <circle cx="478" cy="148" r="5" />
          </g>
        </svg>
      );

    case 'poule-semailles':
      return (
        <svg viewBox="0 0 800 600" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label={alt} className={className}>
          <defs>
            <linearGradient id="psSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#D6E6E8" />
              <stop offset="100%" stopColor="#F5E8C8" />
            </linearGradient>
          </defs>
          <rect width="800" height="600" fill="url(#psSky)" />
          <rect x="24" y="24" width="752" height="552" rx="6" stroke="#8C6423" strokeOpacity="0.35" strokeWidth="1.5" />
          {/* Warm morning sun */}
          <circle cx="620" cy="134" r="56" fill="#F2BE54" fillOpacity="0.85" />
          <circle cx="620" cy="134" r="78" stroke="#D99C32" strokeOpacity="0.35" strokeDasharray="5 6" strokeWidth="2" />
          {/* Tilled earth rows & thriving golden-green wheat shoots */}
          <path d="M24 345C220 315 580 315 776 345V576H24V345Z" fill="#9E774C" />
          <path d="M24 415C220 385 580 385 776 415V576H24V415Z" fill="#825E39" />
          <path d="M24 490C220 465 580 465 776 490V576H24V490Z" fill="#6D4D2D" />
          {/* Sprouting wheat stalks */}
          {[140, 220, 300, 380, 460, 540, 620].map((x, idx) => (
            <g key={x} transform={`translate(${x}, ${320 + (idx % 2) * 35})`}>
              <path d="M0 70C-4 40 2 18 8 0" stroke="#759648" strokeWidth="3.5" strokeLinecap="round" />
              <path d="M-1 42C-18 32 -22 18 -14 8C-6 18 -2 30 -1 42Z" fill="#8AB056" />
              <path d="M2 32C18 22 24 10 18 0C8 10 4 22 2 32Z" fill="#D9AE48" />
            </g>
          ))}
          {/* Vintage copper watering can pouring sparkling droplets */}
          <g transform="translate(154, 174)">
            <rect x="26" y="42" width="84" height="72" rx="10" fill="#B86B3E" stroke="#3A281A" strokeWidth="2.5" />
            <path d="M26 56C4 56 4 104 26 104" stroke="#3A281A" strokeWidth="3" />
            <path d="M110 84L168 42L178 56L110 100Z" fill="#B86B3E" stroke="#3A281A" strokeWidth="2.2" />
            <g fill="#5B8FA8">
              <circle cx="192" cy="72" r="4" />
              <circle cx="206" cy="96" r="4" />
              <circle cx="188" cy="108" r="3.5" />
              <circle cx="216" cy="126" r="4" />
            </g>
          </g>
        </svg>
      );

    case 'poule-parfum':
      return (
        <svg viewBox="0 0 800 600" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label={alt} className={className}>
          <defs>
            <linearGradient id="ppBg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1E3A5F" />
              <stop offset="100%" stopColor="#3B536D" />
            </linearGradient>
            <radialGradient id="ppGlow" cx="50%" cy="56%" r="40%">
              <stop offset="0%" stopColor="#F5C369" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#1E3A5F" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="800" height="600" fill="url(#ppBg)" />
          <rect width="800" height="600" fill="url(#ppGlow)" />
          <rect x="24" y="24" width="752" height="552" rx="6" stroke="#E5C896" strokeOpacity="0.35" strokeWidth="1.5" />
          {/* Rustic farmhouse windowsill */}
          <rect x="130" y="388" width="540" height="36" rx="4" fill="#9E6C3E" stroke="#2D1D12" strokeWidth="2.5" />
          {/* Golden freshly baked loaf of bread */}
          <g transform="translate(260, 268)">
            <path d="M24 120C24 44 82 14 140 14C198 14 256 44 256 120H24Z" fill="#D98B38" stroke="#3A2414" strokeWidth="3" />
            <path d="M84 44L114 78M134 34L162 72M180 46L204 78" stroke="#F6D08A" strokeWidth="4" strokeLinecap="round" />
          </g>
          {/* Swirling golden aroma ribbons drifting into the evening air */}
          <g stroke="#F6D58E" strokeWidth="3" strokeLinecap="round" strokeOpacity="0.82">
            <path d="M320 260C285 205 345 168 310 110" />
            <path d="M400 248C370 190 432 148 398 86" />
            <path d="M480 260C450 205 512 168 478 110" />
          </g>
        </svg>
      );

    case 'poule-table':
      return (
        <svg viewBox="0 0 800 600" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label={alt} className={className}>
          <rect width="800" height="600" fill="#F3EADB" />
          <rect x="24" y="24" width="752" height="552" rx="6" stroke="#8C5332" strokeOpacity="0.35" strokeWidth="1.5" />
          {/* Farmhouse wooden table surface */}
          <rect x="24" y="340" width="752" height="236" fill="#C29563" />
          <line x1="24" y1="340" x2="776" y2="340" stroke="#5A3B1E" strokeWidth="2.5" />
          {/* Linen tablecloth runner */}
          <path d="M220 340H580L620 576H180L220 340Z" fill="#FAF6EE" stroke="#D8CCB8" strokeWidth="2" />
          {/* Wooden cutting board with golden sliced bread */}
          <ellipse cx="400" cy="422" rx="148" ry="44" fill="#9A683B" stroke="#3A2414" strokeWidth="2.5" />
          <path d="M294 414C294 344 344 316 400 316C456 316 506 344 506 414H294Z" fill="#DC903C" stroke="#3A2414" strokeWidth="2.5" />
          <path d="M466 364C498 364 522 384 522 418H466V364Z" fill="#F4D799" stroke="#3A2414" strokeWidth="2.2" />
          {/* Golden wheat stalks flanking the centerpiece */}
          <g stroke="#B8832A" strokeWidth="3" strokeLinecap="round">
            <path d="M170 280C220 220 280 200 345 190" />
            <path d="M630 280C580 220 520 200 455 190" />
          </g>
          <g fill="#E5B64C" stroke="#7A5218" strokeWidth="1.5">
            <ellipse cx="322" cy="192" rx="14" ry="7" transform="rotate(-15 322 192)" />
            <ellipse cx="294" cy="202" rx="14" ry="7" transform="rotate(-22 294 202)" />
            <ellipse cx="478" cy="192" rx="14" ry="7" transform="rotate(15 478 192)" />
            <ellipse cx="506" cy="202" rx="14" ry="7" transform="rotate(22 506 202)" />
          </g>
        </svg>
      );

    case 'chevreuil-soleil':
      return (
        <svg viewBox="0 0 800 600" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label={alt} className={className}>
          <defs>
            <linearGradient id="csSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#213E5E" />
              <stop offset="55%" stopColor="#6D7E8A" />
              <stop offset="100%" stopColor="#F2D7A0" />
            </linearGradient>
          </defs>
          <rect width="800" height="600" fill="url(#csSky)" />
          <rect x="24" y="24" width="752" height="552" rx="6" stroke="#F2D7A0" strokeOpacity="0.4" strokeWidth="1.5" />
          {/* Radiant rising sun behind forest hills */}
          <circle cx="400" cy="400" r="118" fill="#F8C864" fillOpacity="0.72" />
          <path d="M24 445C200 390 600 390 776 445V576H24V445Z" fill="#2A4038" />
          {/* Three luminous golden drops of sunlight descending gently */}
          {[
            { x: 315, y: 176, scale: 1 },
            { x: 400, y: 122, scale: 1.18 },
            { x: 485, y: 186, scale: 0.96 },
          ].map((drop, i) => (
            <g key={i} transform={`translate(${drop.x}, ${drop.y}) scale(${drop.scale})`}>
              <circle cx="0" cy="36" r="34" fill="#FBE08C" fillOpacity="0.28" />
              <path
                d="M0 0C16 24 22 40 22 50C22 62 12 72 0 72C-12 72 -22 62 -22 50C-22 40 -16 24 0 0Z"
                fill="#F7C24C"
                stroke="#FFF2BF"
                strokeWidth="2.5"
              />
              <circle cx="-5" cy="44" r="5" fill="#FFF7D6" />
            </g>
          ))}
        </svg>
      );

    case 'chevreuil-preparation':
      return (
        <svg viewBox="0 0 800 600" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label={alt} className={className}>
          <rect width="800" height="600" fill="#F4ECDC" />
          <rect x="24" y="24" width="752" height="552" rx="6" stroke="#9A7426" strokeOpacity="0.35" strokeWidth="1.5" />
          {/* Warm wooden table */}
          <rect x="24" y="388" width="752" height="188" fill="#BA8E5D" />
          <line x1="24" y1="388" x2="776" y2="388" stroke="#573C20" strokeWidth="2.5" />
          {/* Radiant aura above mixing bowl */}
          <circle cx="400" cy="285" r="140" fill="#F7CC66" fillOpacity="0.34" />
          {/* Mixing bowl */}
          <g transform="translate(260, 316)">
            <path d="M18 32H262C252 114 210 144 140 144C70 144 28 114 18 32Z" fill="#EFECE4" stroke="#1E3A5F" strokeWidth="3" />
            <ellipse cx="140" cy="32" rx="122" ry="22" fill="#F5C95C" stroke="#1E3A5F" strokeWidth="3" />
          </g>
          {/* Floating golden ingredients: wheat ear, honey drop, egg, and three drops of sun */}
          <g fill="#F2B93B" stroke="#7A5218" strokeWidth="2">
            {/* Honey drop */}
            <path d="M400 132C414 154 420 168 420 178C420 190 411 198 400 198C389 198 380 190 380 178C380 168 386 154 400 132Z" />
            {/* Egg */}
            <ellipse cx="520" cy="232" rx="22" ry="28" fill="#F9E5BE" />
            {/* Wheat sheaf */}
            <path d="M242 256L308 188" stroke="#9A6D24" strokeWidth="3.5" strokeLinecap="round" />
            <ellipse cx="294" cy="198" rx="14" ry="7" transform="rotate(-40 294 198)" />
            <ellipse cx="276" cy="216" rx="14" ry="7" transform="rotate(-40 276 216)" />
          </g>
          {/* Three shimmering sun sparks */}
          <g fill="#FFE899">
            <circle cx="348" cy="148" r="7" />
            <circle cx="456" cy="148" r="7" />
            <circle cx="400" cy="96" r="8" />
          </g>
        </svg>
      );

    case 'mamie-sylvette':
    case 'aspan-sylvette':
    default: {
      const isTropical = plateId === 'aspan-sylvette';
      return (
        <svg viewBox="0 0 800 600" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label={alt} className={className}>
          <defs>
            <linearGradient id={`sylvetteBg-${plateId}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={isTropical ? '#142942' : '#1E3A5F'} />
              <stop offset="100%" stopColor={isTropical ? '#1F4252' : '#2D4863'} />
            </linearGradient>
            <radialGradient id={`sylvetteHalo-${plateId}`} cx="50%" cy="46%" r="38%">
              <stop offset="0%" stopColor="#F5D78E" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#1E3A5F" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="800" height="600" fill={`url(#sylvetteBg-${plateId})`} />
          <rect width="800" height="600" fill={`url(#sylvetteHalo-${plateId})`} />
          <rect x="28" y="28" width="744" height="544" rx="8" stroke="#E5D5B5" strokeOpacity="0.38" strokeWidth="1.5" />
          <rect x="42" y="42" width="716" height="516" rx="4" stroke="#E5D5B5" strokeOpacity="0.2" strokeWidth="1" />
          <g fill="#F6DDA0">
            <circle cx="150" cy="128" r="2.4" fillOpacity="0.85" />
            <circle cx="220" cy="96" r="1.8" fillOpacity="0.7" />
            <circle cx="615" cy="118" r="2.2" fillOpacity="0.85" />
            <circle cx="675" cy="176" r="2.6" fillOpacity="0.75" />
            <circle cx="176" cy="240" r="2" fillOpacity="0.6" />
            <circle cx="635" cy="285" r="2.2" fillOpacity="0.7" />
          </g>
          <path
            d="M602 108C582 117 572 140 580 162C588 184 611 195 633 190C608 206 575 198 560 173C545 148 553 115 578 100C587 95 595 99 602 108Z"
            fill="#F5D78E"
            fillOpacity="0.9"
          />
          <circle cx="400" cy="290" r="146" stroke="#E5D5B5" strokeOpacity="0.3" strokeWidth="1.5" />
          <circle cx="400" cy="290" r="132" stroke="#E5D5B5" strokeOpacity="0.24" strokeDasharray="4 6" strokeWidth="1.2" />
          <path d="M110 424C230 398 560 396 690 426" stroke="#C9AD82" strokeWidth="6" strokeLinecap="round" />
          {isTropical ? (
            <g fill="#3E7A65" fillOpacity="0.72" stroke="#E5D5B5" strokeOpacity="0.3" strokeWidth="1.2">
              <path d="M148 416C115 376 112 340 132 308C154 338 164 374 148 416Z" />
              <path d="M188 408C178 368 192 332 222 316C222 350 212 384 188 408Z" />
              <path d="M640 416C672 376 675 340 656 308C634 338 624 374 640 416Z" />
              <path d="M604 410C614 370 600 334 570 318C570 352 580 386 604 410Z" />
            </g>
          ) : (
            <g fill="#C67E3B" fillOpacity="0.78" stroke="#F5E6C8" strokeOpacity="0.3" strokeWidth="1.2">
              <path d="M168 412C146 390 144 362 164 344C182 362 184 390 168 412Z" />
              <path d="M214 405C204 380 216 356 238 348C242 372 232 394 214 405Z" />
              <path d="M626 412C648 390 650 362 630 344C612 362 610 390 626 412Z" />
              <path d="M582 406C592 382 580 358 558 350C554 374 564 395 582 406Z" />
            </g>
          )}
          <g transform="translate(295, 166)">
            <path d="M42 104C42 52 72 22 105 22C138 22 168 52 168 104C168 176 148 220 105 240C62 220 42 176 42 104Z" fill="#F4ECE0" stroke="#1C1917" strokeWidth="3" strokeLinejoin="round" />
            <path d="M54 54L38 18L74 36M156 54L172 18L136 36" fill="#D9C8B2" stroke="#1C1917" strokeWidth="2.8" strokeLinejoin="round" />
            <path d="M48 118C68 134 72 182 58 214C46 196 38 158 48 118Z" fill="#C9B49A" stroke="#1C1917" strokeWidth="2.4" />
            <path d="M162 118C142 134 138 182 152 214C164 196 172 158 162 118Z" fill="#C9B49A" stroke="#1C1917" strokeWidth="2.4" />
            <circle cx="80" cy="96" r="24" fill="#FAF6EE" stroke="#1C1917" strokeWidth="2.4" />
            <circle cx="130" cy="96" r="24" fill="#FAF6EE" stroke="#1C1917" strokeWidth="2.4" />
            <circle cx="80" cy="96" r="11" fill="#E6AE4C" stroke="#1C1917" strokeWidth="2" />
            <circle cx="130" cy="96" r="11" fill="#E6AE4C" stroke="#1C1917" strokeWidth="2" />
            <circle cx="80" cy="96" r="5" fill="#1C1917" />
            <circle cx="130" cy="96" r="5" fill="#1C1917" />
            <circle cx="77" cy="93" r="2" fill="#FFFFFF" />
            <circle cx="127" cy="93" r="2" fill="#FFFFFF" />
            <path d="M97 114L105 130L113 114Z" fill="#D98B32" stroke="#1C1917" strokeWidth="2.2" strokeLinejoin="round" />
            <path d="M84 156C91 163 98 163 105 156C112 163 119 163 126 156M88 180C96 187 114 187 122 180M94 202C101 208 109 208 116 202" stroke="#8C735B" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M84 236V250M92 239V252M118 239V252M126 236V250" stroke="#D98B32" strokeWidth="3.2" strokeLinecap="round" />
          </g>
        </svg>
      );
    }
  }
}

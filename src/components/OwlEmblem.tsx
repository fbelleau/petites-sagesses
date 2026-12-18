interface OwlEmblemProps {
  className?: string;
}

export function OwlEmblem({ className = 'w-14 h-14' }: OwlEmblemProps) {
  return (
    <svg
      viewBox="0 0 96 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Subtle archival medallion ring */}
      <circle cx="48" cy="48" r="44" stroke="currentColor" strokeWidth="1" strokeOpacity="0.28" />
      <circle
        cx="48"
        cy="48"
        r="39"
        stroke="currentColor"
        strokeWidth="0.75"
        strokeDasharray="2 3"
        strokeOpacity="0.35"
      />
      {/* Crescent moon & quiet evening stars */}
      <path
        d="M66 22C63.5 23.2 62 25.8 62.6 28.5C63.2 31.2 65.7 33 68.4 32.8C65.4 34.4 61.5 33.4 59.8 30.3C58.1 27.2 59.2 23.3 62.3 21.6C63.5 21 64.8 21.2 66 22Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeOpacity="0.6"
      />
      {/* Branch */}
      <path
        d="M22 71C34 68.5 58 68.5 74 71.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      {/* Owl body silhouette */}
      <path
        d="M34 39C34 30.5 40.3 25 48 25C55.7 25 62 30.5 62 39C62 52 58 62 48 67C38 62 34 52 34 39Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Ear tufts */}
      <path
        d="M36 31L33 24L40 27.5M60 31L63 24L56 27.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Facial disc & wise eyes */}
      <circle cx="42.5" cy="39" r="5" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="53.5" cy="39" r="5" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="42.5" cy="39" r="1.6" fill="currentColor" />
      <circle cx="53.5" cy="39" r="1.6" fill="currentColor" />
      {/* Beak */}
      <path
        d="M46.2 43.5L48 47L49.8 43.5Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      {/* Folded wings & plumage lines */}
      <path
        d="M36 47C39 50 40 57 38 62M60 47C57 50 56 57 58 62"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M44 53C45.5 54.4 47 54.4 48 53C49 54.4 50.5 54.4 52 53M45 58.5C46.5 59.8 49.5 59.8 51 58.5"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
        strokeOpacity="0.65"
      />
      {/* Claws on branch */}
      <path
        d="M43 67V70M45 67.5V70M51 67.5V70M53 67V70"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </svg>
  );
}

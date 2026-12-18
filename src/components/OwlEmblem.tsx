export const PETITES_SAGESSES_LOGO_URL =
  'https://berceursdutemps.ca/wp-content/uploads/2025/01/Petites-sagesses.-Logo-c-Sylvain-Rivard-768x768.png';

interface OwlEmblemProps {
  className?: string;
}

export function OwlEmblem({ className = 'w-14 h-14' }: OwlEmblemProps) {
  return (
    <img
      src={PETITES_SAGESSES_LOGO_URL}
      alt=""
      aria-hidden="true"
      referrerPolicy="no-referrer"
      className={`object-contain rounded-lg ${className}`}
    />
  );
}

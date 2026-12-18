import { useEffect, useState } from 'react';
import { OwlEmblem } from './OwlEmblem';

interface SafeImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
}

export function SafeImage({ src, alt, fallbackTitle, className = '' }: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EFECE4] via-[#E6E0D3] to-[#DDD6C6] text-[#1E3A5F] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <OwlEmblem className="w-16 h-16 mb-3 opacity-70" />
        <span className="font-serif text-base text-[#1C1917] max-w-[16rem]">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}

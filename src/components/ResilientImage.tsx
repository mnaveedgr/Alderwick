import {useState} from 'react';
import {ImageOff} from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  loading = 'eager',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src.trim()) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#EFECE5] text-[#57534E] border border-[#E2DDD4] px-6 text-center ${className}`}
      >
        <ImageOff className="w-6 h-6 mb-2 text-[#8C847B]" aria-hidden="true" />
        <p className="font-serif text-lg text-[#1C1917]">
          {fallbackTitle || 'Alderwick Portrait'}
        </p>
        <p className="text-xs text-[#78716C] mt-1 max-w-xs">{alt}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}

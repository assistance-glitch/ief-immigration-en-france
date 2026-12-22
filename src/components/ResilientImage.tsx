import { useState } from 'react';
import { FileText } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'IEF Immigration en France',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#0F2942] via-[#173A5E] to-[#1E3A8A] text-white/90 p-8 text-center ${className}`}
      >
        <FileText className="w-8 h-8 mb-3 opacity-80" strokeWidth={1.5} />
        <p className="font-serif text-base font-medium tracking-tight">{fallbackTitle}</p>
        <p className="text-xs text-white/70 mt-1 max-w-xs">{alt}</p>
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

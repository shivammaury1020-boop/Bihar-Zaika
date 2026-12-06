import React, { useState } from 'react';
import { Utensils } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  fallbackTitle?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  imgClassName = '',
  priority = false,
  fallbackTitle,
}) => {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  if (error || !src) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-[#F2E7D5] text-[#641E24] p-6 text-center overflow-hidden ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="w-12 h-12 rounded-full bg-[#641E24]/10 flex items-center justify-center mb-3">
          <Utensils className="w-6 h-6 text-[#641E24]" />
        </div>
        <span className="font-serif-display text-lg font-semibold text-[#401419]">
          {fallbackTitle || alt}
        </span>
        <span className="text-xs text-[#641E24]/75 mt-1">
          Bihar Zaika · Traditional Bihari Delicacy
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#F2E7D5] ${className}`}>
      {!loaded && (
        <div
          className="absolute inset-0 animate-pulse bg-gradient-to-r from-[#F2E7D5] via-[#FFF8EC] to-[#F2E7D5]"
          aria-hidden="true"
        />
      )}
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        referrerPolicy="no-referrer"
        onLoad={() => setLoaded(true)}
        onError={() => setError(true)}
        className={`w-full h-full object-cover transition-all duration-500 ${
          loaded ? 'opacity-100' : 'opacity-0'
        } ${imgClassName}`}
      />
    </div>
  );
};
